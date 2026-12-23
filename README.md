# pivd.eu

Landing page for [pivd.eu](https://pivd.eu).

Static site built with [Astro](https://astro.build). Needs Node 22.23.4 or later.

- `npm install`, then `npm run dev` for local development
- `npm run build` type-checks and writes the site to `dist/`
- Cards and their place on the board are in `src/data/cards.ts`; what a card shows is in `src/components/Face.astro`
- Logo files are in `brand/`
- Pushing to `main` deploys to GitHub Pages
