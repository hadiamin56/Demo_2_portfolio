# Ishfaq Ahmad — photographer portfolio

React 19 + Tailwind CSS v4 + Vite, with React Router for the pages.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # output in dist/
npm run preview   # serve the production build
```

## Deploy (Vercel / Netlify)
Import the repo. Vercel detects Vite automatically (`vercel.json` sets the build command, `dist` output and the single-page rewrite). Netlify uses `public/_redirects`.

## Structure
- `src/data.js` — **all content** (name, contact, photos, Shorts, services, packages, FAQs…). Edit this to change the site.
- `src/pages/` — Home, Work, Videos, About, Clients, Client (project), Contact.
- `src/components/Hero.jsx` — curved moving card carousel + cut-out portrait with the colour-reveal blob (styles in `src/hero.css`).
- `src/components/Shorts.jsx` — the 3D phone coverflow on the home page. Swipe, drag, arrows, dots and keyboard all work; tap play and the Short plays inside the page (YouTube privacy-enhanced embed).
- `src/index.css` — Tailwind theme tokens and a few shared component classes.
- `public/img/ishfaq-cutout.webp` — the cut-out portrait (made with `tools/make-cutout.py`).

## Adding a Short
Add `{ youtube: 'VIDEO_ID', title: '…', kind: 'YouTube Short' }` to `videos` in `src/data.js` (the ID is the part after `/shorts/`).

All names, clients, testimonials, phone and location are placeholders. Photography via Unsplash.
