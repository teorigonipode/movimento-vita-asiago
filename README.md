# Centro Aiuto alla Vita – Altopiano dei Sette Comuni

Sito web del Centro Aiuto alla Vita dell'Altopiano dei Sette Comuni (Movimento per la Vita Italiano).

## Panoramica

Sito informativo e di contatto che offre ascolto, accoglienza e aiuto concreto a donne, mamme e famiglie in difficoltà.

**Architettura statica: nessun backend, nessun database, nessuna autenticazione.**

## Tecnologie

- **Frontend:** React 18 + TypeScript + Vite + Tailwind CSS
- **Routing:** React Router DOM v7 (SPA con Vercel rewrites)
- **SEO:** Prerendering statico post-build + JSON-LD structured data
- **Analytics:** Vercel Web Analytics (first-party, privacy-friendly)
- **CI:** GitHub Actions (typecheck, lint, build)
- **Deploy:** Vercel

## Setup locale

### Prerequisiti

- Node.js 18+
- npm

### Installazione

1. Clona il repository:
```bash
git clone <url-repo>
cd movimento-vita-asiago
```

2. Installa le dipendenze:
```bash
npm install
```

3. Crea il file `.env` copiando da `.env.example`:
```bash
cp .env.example .env
```

4. Avvia il server di sviluppo:
```bash
npm run dev
```

Il sito sarà disponibile su `http://localhost:5173`.

### Variabili ambiente

| Variabile | Descrizione |
|-----------|-------------|
| `VITE_PUBLIC_SITE_URL` | URL pubblico del sito (per canonical, OG, sitemap, prerendering). Attuale: `https://movimento-vita-asiago.vercel.app`, in futuro: dominio definitivo |

## Build e prerendering

```bash
npm run build
```

La build esegue due fasi:
1. **Vite build** — compila l'app React in asset statici
2. **Prerendering** — genera file HTML indipendenti per ogni route pubblica con metadata specifici (title, description, canonical, Open Graph)

I file prerenderati si trovano in `dist/<route>/index.html`. I crawler e i bot di social media ricevono metadata completi senza eseguire JavaScript.

La build viene deployata automaticamente su Vercel ad ogni push su `main`.

## CI (GitHub Actions)

La pipeline `.github/workflows/ci.yml` esegue automaticamente su push e pull request:

- `npm ci`
- `npm run typecheck`
- `npm run lint`
- `npm run build`

La pipeline non effettua deploy (Vercel gestisce il deploy automaticamente).

## Route pubbliche

| Route | Descrizione |
|-------|-------------|
| `/` | Home |
| `/chi-siamo` | Chi siamo |
| `/come-possiamo-aiutarti` | Servizi offerti |
| `/non-sei-sola` | Supporto per gravidanza difficile |
| `/donazioni` | Sostienici |
| `/volontari` | Diventa volontario |
| `/notizie` | Notizie ed eventi |
| `/notizie/:slug` | Dettaglio notizia |
| `/contatti` | Contatti |
| `/privacy-policy` | Privacy Policy |
| `/cookie-policy` | Cookie Policy |
| `*` | Pagina 404 |

## Configurazione

### Dati di contatto

Tutti i dati di contatto sono centralizzati in `src/config/site.ts` come singola source of truth.

### Notizie

Le notizie sono statiche e versionate nel repository.

- `src/content/news.ts` — contenuto (array di notizie)
- `src/services/news.ts` — service layer
- `src/pages/Notizie.tsx` — elenco notizie pubblicate
- `src/pages/NotiziaDetail.tsx` — dettaglio notizia

Per aggiungere una notizia, aggiungi un oggetto all'array `newsPosts` con la struttura `NewsPost` e imposta `published: true`.

### Sitemap e robots

- `public/sitemap.xml` — route pubbliche (aggiornare quando si aggiungono news pubblicate)
- `public/robots.txt` — permette l'indicizzazione e punta alla sitemap

## Security headers

Il file `vercel.json` configura security headers per tutte le route:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

Asset statici hanno cache `max-age=31536000, immutable`.

## Script disponibili

```bash
npm run dev        # Server di sviluppo
npm run build      # Build + prerendering
npm run typecheck  # Controllo tipi TypeScript
npm run lint       # Linting ESLint
npm run preview    # Anteprima build locale
```

## Vercel Web Analytics

Il progetto utilizza Vercel Web Analytics per statistiche anonime e aggregate. Il componente `<Analytics />` è integrato in `src/main.tsx`. Il sistema è first-party e non utilizza cookie per identificare i visitatori.

## Documentazione

- [Stato del progetto](docs/project-status.md)
- [Legacy Supabase](docs/legacy-supabase.md)
- [Roadmap backend](docs/backend-roadmap.md)
- [Dominio e SEO](docs/domain-and-seo.md)

## Licenza

Progetto proprietario — Centro Aiuto alla Vita – Altopiano dei Sette Comuni.
