# Demo 2 — Multi-profession portfolio system

A data-driven, build-free portfolio template (vanilla ES modules). One architecture, five visual personalities:
Architect (default), Photographer, Civil engineer, Contractor, Consultant.

**Run:** `python3 -m http.server 8000` then open `http://localhost:8000/`. Switch professions with the bar at the top, or `?profile=photographer` etc.
Also works on GitHub Pages / any static host.

## Adapt for a client
- `js/data/<profile>.js` — all content: brand, hero, projects (case studies), films, about, services, trust, contact.
- `js/theme.js` — colours, fonts and type behaviour per profile.
- Project `caseType`: `editorial` | `technical` | `gallery`; `layout`: `wide | split | tall | stack`; home `workLayout`: `editorial | gallery | index`; hero `variant`: `editorial | cinema | spec | proof | statement`.
- **Films:** set a YouTube video `id` and a `poster` image. Videos load via a lightweight facade (youtube-nocookie iframe only after click). The demo IDs are placeholders — replace with real videos.
- **Contact form:** set `contact.formEndpoint` (e.g. a Formspree URL) to post directly; otherwise it opens a prefilled `mailto:`.
- Images are Unsplash photos referenced by ID (`imgUrl` in `js/lib/util.js`); swap for client photography.

All names, testimonials, awards and licence numbers are fictional demo content.
