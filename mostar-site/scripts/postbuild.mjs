// Scans the BUILT html as a second line of defence, then writes robots.txt.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const OUT = process.env.OUT_DIR || 'dist';
const PREVIEW = process.env.PREVIEW === 'true';
const LAUNCHED = process.env.PUBLIC_LAUNCHED === 'true';
const banned = JSON.parse(fs.readFileSync('scripts/banned-terms.json', 'utf8'));
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const errors = [];
const warns = [];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

const inlineHashes = new Set();
let pages = 0;
for (const file of walk(OUT).filter((f) => f.endsWith('.html'))) {
  pages += 1;
  const html = fs.readFileSync(file, 'utf8');
  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&');
  const hits = [];
  for (const t of banned.caseSensitive) if (new RegExp(`\\b${esc(t)}\\b`).test(text)) hits.push(t);
  for (const t of banned.caseInsensitive) if (text.toLowerCase().includes(t.toLowerCase())) hits.push(t);
  for (const p of banned.patterns) if (new RegExp(p).test(text)) hits.push(`pattern ${p}`);
  // Hash every inline script that runs (JSON-LD data blocks are not executed and need no hash).
  for (const m of html.matchAll(/<script(?![^>]*type="application\/ld\+json")(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
    inlineHashes.add('sha256-' + crypto.createHash('sha256').update(m[1]).digest('base64'));
  }
  const rel = path.relative(OUT, file);
  if (hits.length) (PREVIEW ? warns : errors).push(`${rel}: blocked terms (${[...new Set(hits)].join(', ')})`);
  if (/href="#"/.test(html)) errors.push(`${rel}: placeholder link (href="#")`);
  if (LAUNCHED && /preview-bar|preview-tag/.test(html)) errors.push(`${rel}: preview markers present in a launch build`);
  if (LAUNCHED && !/name="robots" content="index, follow"/.test(html) && !/holding/.test(html)) {
    warns.push(`${rel}: not marked indexable`);
  }
}

const csp = [
  "default-src 'self'",
  `script-src 'self' ${[...inlineHashes].map((h) => `'${h}'`).join(' ')}`.trim(),
  "style-src 'self'",
  "style-src-attr 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
].join('; ');
const headers = [
  '/*',
  `  Content-Security-Policy: ${csp}`,
  '  X-Content-Type-Options: nosniff',
  '  Referrer-Policy: strict-origin-when-cross-origin',
  '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()',
  '  Cross-Origin-Opener-Policy: same-origin',
  '  X-Frame-Options: DENY',
  ...(LAUNCHED ? ['  Strict-Transport-Security: max-age=31536000'] : []),
  '/_astro/*',
  '  Cache-Control: public, max-age=31536000, immutable',
  '',
].join('\n');
fs.writeFileSync(path.join(OUT, '_headers'), headers);

fs.writeFileSync(path.join(OUT, 'robots.txt'), LAUNCHED ? 'User-agent: *\nAllow: /\n' : 'User-agent: *\nDisallow: /\n');

for (const w of warns) console.warn(`warning  ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`ERROR    ${e}`);
  console.error(`\nPost-build scan failed with ${errors.length} error(s). Do not publish ${OUT}/.`);
  process.exit(1);
}
console.log(`Post-build scan passed (${pages} pages). robots.txt: ${LAUNCHED ? 'allow' : 'disallow all'}. _headers written (${inlineHashes.size} inline script hash(es)).`);
