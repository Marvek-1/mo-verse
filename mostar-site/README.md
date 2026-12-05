# MoStar site (starter)

A static site (Astro) where **nothing is public until the publisher approves it**.

## Run it
```
npm install
npx astro telemetry disable
npm run dev            # local preview: shows everything, tagged "Preview: not approved"
npm run build:preview  # writes dist-preview/ for private viewing ONLY. Never deploy it.
npm run build          # production: builds only approved content, then scans the output
```
Requires Node 22 or later.

## How approval works
Every entry (papers, Guardians, Universe systems, roadmap items, updates, base models, the About page)
has `public` and `approvedBy`. An entry appears on the production site only when `public` is `true`
AND `approvedBy` is filled in. **Only the publisher sets these.** Agents may draft; they never approve.
The home page is a holding page until `site.json` has `copyApprovedBy`.

## What the build refuses (`scripts/check-content.mjs`, run before every build)
- `public: true` without `approvedBy`.
- Status Built without `lastVerified` (and, for Universe entries, without `evidenceUrl`).
- Any `[CONFIRM]`, blocked term, statistic, or institution name in public content
  (list in `scripts/banned-terms.json`).
- A paper whose citations and references do not match one to one.
- A base model made public without a verified tag and a licence.
- `PREVIEW` and `PUBLIC_LAUNCHED` both true.
- At launch (`PUBLIC_LAUNCHED=true`): missing contact address, missing privacy, terms, accessibility or
  security pages, or unapproved site copy.

`scripts/postbuild.mjs` then scans the built HTML the same way, rejects placeholder links, writes
`robots.txt` (disallow all until launch), and writes `_headers` with a Content Security Policy that
allows only the site's own scripts (inline scripts are hashed) plus standard security headers.
Use the `_headers` file as is on Netlify or Cloudflare Pages, or translate it for your host.

## Where things live
- `src/data/*.json`: site settings, About, Guardians, base models, Universe, roadmap, updates.
- `src/content/principles/*.md`: the principle papers (front matter defines status, review, approval).
- `src/layouts/`: `Base.astro` (header, footer), `Doc.astro` (three-column paper layout).
- `src/pages/`: one route file per section. A section's pages exist only if it has approved content.

## Before launch (not done here)
1. Read each entry, fix it in your own words, and set `public` and `approvedBy` yourself.
2. Confirm every "Built" status by checking the system yourself, then set `lastVerified`.
3. Confirm each base model's exact deployed tag and copy its licence from the model's own page.
4. Add the real logo, an Open Graph image (no faces, counters or logos of others), and self-hosted fonts.
5. Write and add the privacy, terms, accessibility and security pages, and set `contactEmail`.
6. Have Kiswahili and Ibibio text written by speakers before adding languages.
7. Set `SITE_URL`, deploy to a host that serves `_headers`, add HSTS only once HTTPS is confirmed,
   then build with `PUBLIC_LAUNCHED=true`.
8. Test on a real phone, with a keyboard only, and with a screen reader. Run Lighthouse on the live URL.
9. Strip metadata from every asset. Search the built files for hostnames, emails and tokens.

## Rules
- Never deploy `dist-preview/`.
- Never let an agent set `approvedBy`, `lastVerified` or `copyApprovedBy`.
- Keep this project out of any repository or CI that deploys automatically until you have read it.
