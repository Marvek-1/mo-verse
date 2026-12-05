// Content gate. Runs before every build. Fails the build if anything unsafe would be published.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const PREVIEW = process.env.PREVIEW === 'true';
const LAUNCHED = process.env.PUBLIC_LAUNCHED === 'true';
const STATUSES = ['Built', 'Building', 'Planned', 'Paused'];
const HORIZONS = ['Next', 'Then', 'Later', 'Not planned'];
const KINDS = ['Upgrade', 'Update', 'Fix', 'Status change', 'Correction'];

const errors = [];
const warns = [];
const err = (m) => errors.push(m);
const warn = (m) => warns.push(m);
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const banned = readJson('scripts/banned-terms.json');
function bannedIn(text) {
  const hits = [];
  for (const t of banned.caseSensitive) if (new RegExp(`\\b${esc(t)}\\b`).test(text)) hits.push(t);
  for (const t of banned.caseInsensitive) if (text.toLowerCase().includes(t.toLowerCase())) hits.push(t);
  for (const p of banned.patterns) if (new RegExp(p).test(text)) hits.push(`pattern ${p}`);
  return hits;
}
function strings(v, out = []) {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => strings(x, out));
  return out;
}

if (PREVIEW && LAUNCHED) err('PREVIEW and PUBLIC_LAUNCHED cannot both be true. A preview build must never be launched.');

function checkGated(label, entry, { needsEvidence = false, scanFields } = {}) {
  const isPublic = entry.public === true;
  if (isPublic && !entry.approvedBy) err(`${label}: public is true but approvedBy is empty.`);
  if (entry.status !== undefined && !STATUSES.includes(entry.status)) err(`${label}: status "${entry.status}" is not one of ${STATUSES.join(', ')}.`);
  if (isPublic && entry.status === 'Built') {
    if (!entry.lastVerified) err(`${label}: status is Built but lastVerified is empty.`);
    if (needsEvidence && !entry.evidenceUrl) err(`${label}: status is Built but evidenceUrl is empty.`);
  }
  const text = (scanFields ?? strings(entry)).join('\n');
  const hits = bannedIn(text);
  if (hits.length) (isPublic ? err : warn)(`${label}: contains blocked terms (${[...new Set(hits)].join(', ')}).`);
  if (isPublic && /href="#"/.test(text)) err(`${label}: contains a placeholder link (href="#").`);
}

// ---- Site-level ----
const site = readJson('src/data/site.json');
const siteHits = bannedIn([site.name, site.tagline, site.description].join('\n'));
if (siteHits.length) err(`site.json: contains blocked terms (${siteHits.join(', ')}).`);
if (LAUNCHED) {
  if (!site.copyApprovedBy) err('Launch: site.json copyApprovedBy is empty.');
  if (!site.contactEmail) err('Launch: site.json contactEmail is empty.');
  for (const k of ['privacy', 'terms', 'accessibility', 'security']) {
    if (!site.legal?.[k]) err(`Launch: site.json legal.${k} is empty. The page must exist before launch.`);
  }
}

// ---- Registers ----
const about = readJson('src/data/about.json');
checkGated('about.json', about);

const models = readJson('src/data/baseModels.json');
const modelIds = new Set();
for (const m of models) {
  modelIds.add(m.id);
  checkGated(`baseModels:${m.id}`, m, { scanFields: [] });
  if (m.public === true) {
    if (!m.verifiedOn) err(`baseModels:${m.id}: public but verifiedOn is empty. Confirm the deployed tag first.`);
    if (!m.license) err(`baseModels:${m.id}: public but license is empty. Copy it from the model's own page.`);
  }
}

const guardians = readJson('src/data/guardians.json');
const ids = new Set();
for (const g of guardians) {
  if (ids.has(g.id)) err(`guardians: duplicate id ${g.id}.`);
  ids.add(g.id);
  checkGated(`guardians:${g.id}`, g);
  if (g.baseModelId && !modelIds.has(g.baseModelId)) err(`guardians:${g.id}: baseModelId ${g.baseModelId} not found.`);
  if (g.public === true && (!g.role || !g.summary || !g.doesNot)) err(`guardians:${g.id}: role, summary and doesNot are required.`);
}

const universe = readJson('src/data/universe.json');
const uIds = new Set();
for (const u of universe) {
  if (uIds.has(u.id)) err(`universe: duplicate id ${u.id}.`);
  uIds.add(u.id);
}
for (const u of universe) {
  checkGated(`universe:${u.id}`, u, { needsEvidence: true });
  for (const w of u.worksWith ?? []) if (!uIds.has(w)) err(`universe:${u.id}: worksWith ${w} not found.`);
  if (u.public === true && (!u.oneLine || !u.notThis)) err(`universe:${u.id}: oneLine and notThis are required.`);
}

const roadmap = readJson('src/data/roadmap.json');
for (const r of roadmap) {
  checkGated(`roadmap:${r.id}`, r);
  if (!HORIZONS.includes(r.horizon)) err(`roadmap:${r.id}: horizon "${r.horizon}" is not one of ${HORIZONS.join(', ')}.`);
}

// ---- Principle papers ----
const dir = 'src/content/principles';
const known = new Set([...ids, ...uIds]);
const slugs = new Set();
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md'))) {
  const { data: fm, content } = matter(fs.readFileSync(path.join(dir, f), 'utf8'));
  const label = `principles:${f}`;
  for (const k of ['slug', 'number', 'id', 'title', 'type', 'version', 'status', 'review', 'publisher', 'claim']) {
    if (fm[k] === undefined || fm[k] === null || fm[k] === '') err(`${label}: front matter "${k}" is required.`);
  }
  if (slugs.has(fm.slug)) err(`${label}: duplicate slug ${fm.slug}.`);
  slugs.add(fm.slug);
  known.add(fm.id);
  checkGated(label, fm, { scanFields: [fm.title, fm.standfirst ?? '', ...(fm.claim ?? []), content] });

  if (fm.published === true) {
    // Citations and references must match exactly. A reference nobody cites is decoration.
    const cites = new Set([...content.matchAll(/class="cite"[^>]*href="#ref-(\d+)"/g)].map((m) => m[1]));
    const refs = new Set([...content.matchAll(/<li id="ref-(\d+)"/g)].map((m) => m[1]));
    for (const c of cites) if (!refs.has(c)) err(`${label}: citation [${c}] has no matching reference.`);
    for (const r of refs) if (!cites.has(r)) err(`${label}: reference [${r}] is never cited in the text.`);
    if (!/^##\s+Abstract\s*$/m.test(content)) err(`${label}: an "Abstract" section is required.`);
  }
}

// ---- Updates ----
const updates = readJson('src/data/updates.json');
for (const u of updates) {
  const label = `updates:${u.id}`;
  checkGated(label, u);
  if (!KINDS.includes(u.kind)) err(`${label}: kind "${u.kind}" is not one of ${KINDS.join(', ')}.`);
  if (!known.has(u.component)) err(`${label}: component "${u.component}" not found.`);
  if (!u.evidenceUrl) err(`${label}: evidenceUrl is required.`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(u.date ?? '')) err(`${label}: date must be YYYY-MM-DD.`);
  if (typeof u.summary === 'string' && u.summary.length > 160) err(`${label}: summary is over 160 characters.`);
}

for (const w of warns) console.warn(`warning  ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`ERROR    ${e}`);
  console.error(`\nContent gate failed with ${errors.length} error(s).`);
  process.exit(1);
}
console.log(`Content gate passed${PREVIEW ? ' (preview mode: unapproved content will be shown and tagged)' : ''}.`);
