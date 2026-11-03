# MediaKit • Giovanni Mannara (INGEIMAKS)

Sito mediakit professionale realizzato con Next.js (App Router), React, TypeScript, Tailwind, shadcn/ui e icone Lucide.

## Requisiti

- Node 18+ / 20+
- npm

## Setup

```bash
npm install
npm run dev
```

Apri `http://localhost:3000/` per vedere l'app in sviluppo (in dev non c'è basePath).

## Struttura

- `src/app/page.tsx`: server component che compone le sezioni
- `src/components/site/*`: sezioni del sito (header, hero con scena 3D `PcbScene` in three.js, about, reach + numeri YouTube, audience, video, brand, formati, policy editoriale, contatti, footer)
- `src/components/ui/*`: componenti UI stile shadcn
- `src/data/stats.ts`: statistiche canale (generate da `scripts/update-stats.mjs`)
- `src/data/socials.ts`: dati social (generati dallo script)
- `src/locales/{en,it}.ts`: traduzioni (inglese lingua principale, italiano opzionale)
- `src/data/reach.ts`: reach totale multipiattaforma calcolata da stats + socials
- `src/data/video-prefs.json`: video da nascondere (`hidden`) e video in evidenza (`featured`), rispettati anche dallo script stats
- `src/lib/config.ts`: fonte di verità per basePath e URL del sito
- `src/app/globals.css`: tema personalizzato e Tailwind

## Aggiornare le statistiche

Lo script `scripts/update-stats.mjs` aggiorna `src/data/stats.ts` e `src/data/socials.ts` usando la YouTube Data API e degli scraper best-effort per i social.

Metriche principali:

- **Media views per video**: views totali del canale ÷ video pubblicati (coerente con i totali).
- **Media views per video lungo (12 mesi)**: solo video > 3 minuti, pubblicati negli ultimi 12 mesi e con almeno 14 giorni di vita.
- Gli Shorts sono i video ≤ 3 minuti.

```bash
# Richiede YOUTUBE_API_KEY in .env.local (senza chiave lo script salta e termina con successo)
npm run update:stats
```

## Build statico e deploy (GitHub Pages)

Con `output: "export"` impostato in `next.config.ts`, il build genera direttamente i file statici in `out/`:

```bash
npm run build
```

I file statici saranno in `out/`.

Push su `master`: la Action `deploy.yml` pubblica su `gh-pages`.

## Note

- Le immagini sono non ottimizzate per compatibilità con l'export statico.
- Aggiorna i link social e contatti se necessario.
