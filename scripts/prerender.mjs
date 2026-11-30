/**
 * Lightweight post-build prerendering for Vite SPA.
 *
 * Generates static HTML files for each public route by copying the built
 * index.html and injecting per-route <title>, meta description, canonical URL,
 * and Open Graph tags into the <head>.
 *
 * This ensures crawlers and social preview bots receive route-specific metadata
 * in the initial HTML response, without executing JavaScript.
 *
 * The SPA JS bundle is still included so the full React app hydrates on the
 * client as usual. No SSR or runtime server is involved.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';

const ROOT = process.cwd();
const DIST = join(ROOT, 'dist');
const BASE_URL = process.env.VITE_PUBLIC_SITE_URL || 'https://movimento-vita-asiago.vercel.app';

const routes = [
  { path: '/', title: 'Centro Aiuto alla Vita | Altopiano dei Sette Comuni', description: "Centro Aiuto alla Vita dell'Altopiano dei Sette Comuni: ascolto, accoglienza e sostegno concreto per donne, mamme e famiglie in difficoltà." },
  { path: '/chi-siamo', title: 'Chi siamo | Centro Aiuto alla Vita', description: "Il Centro Aiuto alla Vita del Movimento per la Vita per l'Altopiano dei Sette Comuni." },
  { path: '/come-possiamo-aiutarti', title: 'Come possiamo aiutarti | Centro Aiuto alla Vita', description: "Ascolto, accoglienza e orientamento per gravidanza e maternità nell'Altopiano dei Sette Comuni." },
  { path: '/non-sei-sola', title: 'Non sei sola | Centro Aiuto alla Vita', description: "Ascolto e sostegno per chi vive una gravidanza difficile o inattesa nell'Altopiano dei Sette Comuni." },
  { path: '/donazioni', title: 'Sostienici | Centro Aiuto alla Vita', description: "Sostieni il Centro Aiuto alla Vita dell'Altopiano dei Sette Comuni." },
  { path: '/volontari', title: 'Diventa volontario | Centro Aiuto alla Vita', description: "Scopri come diventare volontario del Centro Aiuto alla Vita dell'Altopiano dei Sette Comuni." },
  { path: '/notizie', title: 'Notizie ed eventi | Centro Aiuto alla Vita', description: 'Rimani aggiornato sulle iniziative, gli eventi e le comunicazioni del Centro Aiuto alla Vita.' },
  { path: '/contatti', title: 'Contatti | Centro Aiuto alla Vita', description: "Contatta il Centro Aiuto alla Vita dell'Altopiano dei Sette Comuni: telefono, email, sede e orari." },
  { path: '/privacy-policy', title: 'Privacy Policy | Centro Aiuto alla Vita', description: 'Informativa sul trattamento dei dati personali del Centro Aiuto alla Vita.' },
  { path: '/cookie-policy', title: 'Cookie Policy | Centro Aiuto alla Vita', description: 'Informativa sull\'uso dei cookie e sulla raccolta di statistiche anonime su questo sito.' },
];

const template = readFileSync(join(DIST, 'index.html'), 'utf-8');

function injectMeta(html, { title, description, path }) {
  const canonical = `${BASE_URL}${path}`;
  const ogImage = `${BASE_URL}/brand/logo-cav-mpv-altopiano.png`;

  let out = html;

  // Replace title
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);

  // Replace or insert meta description
  if (/<meta\s+name="description"/i.test(out)) {
    out = out.replace(/<meta\s+name="description"\s+content="[^"]*"/i, `<meta name="description" content="${description}"`);
  } else {
    out = out.replace('</head>', `  <meta name="description" content="${description}" />\n  </head>`);
  }

  // Insert canonical link if not present
  if (!/<link\s+rel="canonical"/i.test(out)) {
    out = out.replace('</head>', `  <link rel="canonical" href="${canonical}" />\n  </head>`);
  } else {
    out = out.replace(/<link\s+rel="canonical"\s+href="[^"]*"/i, `<link rel="canonical" href="${canonical}"`);
  }

  // Insert/replace og:title
  if (/<meta\s+property="og:title"/i.test(out)) {
    out = out.replace(/<meta\s+property="og:title"\s+content="[^"]*"/i, `<meta property="og:title" content="${title}" />`);
  } else {
    out = out.replace('</head>', `  <meta property="og:title" content="${title}" />\n  </head>`);
  }

  // Insert/replace og:description
  if (/<meta\s+property="og:description"/i.test(out)) {
    out = out.replace(/<meta\s+property="og:description"\s+content="[^"]*"/i, `<meta property="og:description" content="${description}" />`);
  } else {
    out = out.replace('</head>', `  <meta property="og:description" content="${description}" />\n  </head>`);
  }

  // Insert/replace og:url
  if (/<meta\s+property="og:url"/i.test(out)) {
    out = out.replace(/<meta\s+property="og:url"\s+content="[^"]*"/i, `<meta property="og:url" content="${canonical}" />`);
  } else {
    out = out.replace('</head>', `  <meta property="og:url" content="${canonical}" />\n  </head>`);
  }

  // Insert/replace twitter:title
  if (/<meta\s+name="twitter:title"/i.test(out)) {
    out = out.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"/i, `<meta name="twitter:title" content="${title}" />`);
  } else {
    out = out.replace('</head>', `  <meta name="twitter:title" content="${title}" />\n  </head>`);
  }

  // Insert/replace twitter:description
  if (/<meta\s+name="twitter:description"/i.test(out)) {
    out = out.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"/i, `<meta name="twitter:description" content="${description}" />`);
  } else {
    out = out.replace('</head>', `  <meta name="twitter:description" content="${description}" />\n  </head>`);
  }

  return out;
}

let count = 0;
for (const route of routes) {
  const html = injectMeta(template, route);
  let outPath;
  if (route.path === '/') {
    outPath = join(DIST, 'index.html');
  } else {
    const dir = join(DIST, route.path);
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    outPath = join(dir, 'index.html');
  }
  writeFileSync(outPath, html, 'utf-8');
  count++;
}

console.log(`Prerendered ${count} routes.`);
