# gfconsultingweb

Source for [gfconsulting.dk](https://gfconsulting.dk/) — the one-page site for GF Consulting ApS.

Built with Next.js (App Router), Tailwind CSS v4 and the Geist font, exported as static HTML.

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

The static site is written to `out/` and can be uploaded to any static host
(Cloudflare Pages, Netlify, GitHub Pages, …).

## Structure

- `app/page.tsx` — page content (header, hero, about, company info, footer)
- `app/layout.tsx` — metadata, fonts
- `app/globals.css` — all styling
- `public/favicon.svg` — favicon
