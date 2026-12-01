# Noor Halvorsen — photographer portfolio (demo)

A simple, fast, multipage portfolio for a photographer. No build step.

Pages: `index.html` (intro) · `work.html` (photo gallery + filters + lightbox) · `videos.html` (YouTube) · `about.html` (skills, type of work) · `clients.html` + `client.html` (clients and client work) · `contact.html` (details, form, WhatsApp).

Run: `python3 -m http.server 8000` and open http://localhost:8000/ (or host on any static host / GitHub Pages).

## Make it yours — edit `js/data.js`
- `site`: name, email, phone, **WhatsApp number** (digits only, international format), hours, social links, menu.
- `intro`, `photos`, `videos`, `skills`, `services`, `clients`, `testimonials`, `work` (client projects).
- Videos: set `youtube` to a real YouTube video ID. They only load after the visitor presses play. The demo IDs are placeholders.
- Contact form: "Send on WhatsApp" opens WhatsApp with the message pre-filled; "Send by email" opens a pre-filled email, or posts directly if `site.formEndpoint` is set (Formspree etc.).
- Photos are Unsplash IDs; replace with the photographer's own images.

All names, clients and testimonials are fictional demo content.
