# Project status — Centro Aiuto alla Vita Altopiano dei Sette Comuni

Updated: 2026-11-30

## Repository

- Repository: `teorigonipode/movimento-vita-asiago`
- Branch: `main`
- Production hosting: Vercel
- Temporary production URL: `https://movimento-vita-asiago.vercel.app`

## Current architecture

```
GitHub → Vercel → future custom domain
```

Static React/Vite site with post-build prerendering. No Supabase, database, authentication, admin area, backend, serverless functions, or Bolt runtime dependency. News and testimonials are versioned in the repository; contact actions use `tel:` and `mailto:` links.

## Current branding

- Brand: **Centro Aiuto alla Vita – Altopiano dei Sette Comuni**
- Official logo: `public/brand/logo-cav-mpv-altopiano.png`
- Favicon assets: `public/favicon.ico`, `public/favicon-16x16.png`, `public/favicon-32x32.png`, `public/favicon-192x192.png`, `public/favicon-512x512.png`, `public/apple-touch-icon.png`

## Official contact data

- Phone: `0424 1954228` — `tel:+3904241954228`
- Email: `cavmpvaltopiano7comuni@gmail.com`
- Location: `Presso il Centro Giovanile di Asiago`
- Wednesday: `14:00 – 15:30`
- Friday: `09:30 – 11:00`

All runtime components read these values from `src/config/site.ts`.

## Routes

- `/` — Home
- `/chi-siamo`
- `/come-possiamo-aiutarti`
- `/non-sei-sola`
- `/donazioni`
- `/volontari`
- `/notizie`
- `/notizie/:slug`
- `/contatti`
- `/privacy-policy`
- `/cookie-policy`
- `*` — 404 catch-all (noindex)

## Full production readiness pass (2026-11-30)

### 404 page
- Added `src/pages/NotFound.tsx` with branded 404 page, noindex, links to home and contacts.
- Catch-all route `*` added in `App.tsx`.

### Security headers
- `vercel.json` now includes: `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`.
- Static asset cache headers: `max-age=31536000, immutable` for `/assets/*` and image/font files.

### GitHub Actions CI
- `.github/workflows/ci.yml` runs on push/PR to `main`: `npm ci`, `npm run typecheck`, `npm run lint`, `npm run build`.
- No deploy step — Vercel handles deployment independently.

### Structured data (JSON-LD)
- `index.html` includes two JSON-LD scripts:
  - `NGO` type: name, description, url, logo, telephone, email, areaServed.
  - `WebSite` type: name, url, inLanguage.
- Visible to crawlers without JavaScript execution.

### SEO prerendering
- `scripts/prerender.mjs` generates static HTML for 10 public routes post-build.
- Each prerendered file has route-specific: `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:title`, `og:description`, `og:url`, `twitter:title`, `twitter:description`.
- Crawlers and social preview bots receive complete metadata in the initial HTML response.
- No SSR or runtime server involved — pure static file generation.
- Build script updated: `vite build && node scripts/prerender.mjs`.

### Accessibility (WCAG 2.2 AA)
- Skip-to-content link added in `Layout.tsx` (visible on focus).
- `main` element has `id="main-content"` as skip link target.
- Global `focus-visible` style with green outline ring.
- All interactive elements have `focus:ring` classes.
- All images have descriptive `alt` text.
- All icons use `aria-hidden="true"`.
- External links use `rel="noopener noreferrer"`.
- Heading hierarchy: single H1 per page, h2 for sections.

### Performance
- Font preconnect links added to `index.html` (`fonts.googleapis.com`, `fonts.gstatic.com`).
- `@import` for Google Fonts removed from CSS (replaced by preconnect + link in HTML).
- Static asset caching: immutable for 1 year.
- Bundle size: 249.45 KB JS (73.87 KB gzip), 19.97 KB CSS (4.70 KB gzip).

### Dependency audit
- Production vulnerabilities: **0** (`npm audit --omit=dev`).
- Dev vulnerabilities: 15 (transitive deps of eslint/vite, do not affect production bundle).
- No major version upgrades applied (would be invasive and out of scope).

## Test results (2026-11-30)

| Test | Result |
|------|--------|
| `npm run typecheck` | PASS |
| `npm run lint` | PASS |
| `npm run build` | PASS (prerendered 10 routes) |

## Content status

- News array is empty until verified local news are supplied.
- Testimonials array is empty; no testimonials are invented or copied.
- Donation page does not show IBAN, tax code, P.IVA, or 5x1000 code until verified.
- No external resource is presented as locally managed.

## LEGAL REVIEW NEEDED

- **Privacy Policy**: base giuridica, tempi di conservazione, eventuale DPO. Public page omits unverified sections.
- **Cookie Policy**: confirm with legal counsel whether the Vercel Web Analytics description is sufficient for GDPR transparency.
- **5x1000 and donation**: financial data must be verified before publication.

## Data still needed from the client

- Exact civic address (if different from Centro Giovanile).
- Verified IBAN, CF/P.IVA, 5x1000 code.
- RUNTS information.
- Official Facebook/Instagram URLs.
- Authorized photographs.
- Real testimonials and first news/events.
- Transparency documents.
- Legal review of Privacy Policy and Cookie Policy.

## SEO and portability

- `VITE_PUBLIC_SITE_URL` is the canonical base URL.
- `public/robots.txt` allows indexing, points to sitemap.
- `public/sitemap.xml` contains 8 public routes (no `/notizie/:slug` until real news exist).
- OG image uses official logo as temporary fallback; custom 1200x630 social preview is a future improvement.
- Prerendered HTML ensures crawler-visible metadata without JS execution.
- PORTABILITY CHECK: PASS — `npm install` and `npm run build` require no backend configuration.

## Legacy

Supabase cleanup history: `docs/legacy-supabase.md`. Backend criteria: `docs/backend-roadmap.md`. Domain steps: `docs/domain-and-seo.md`.
