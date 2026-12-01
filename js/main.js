import { esc, $, profileId, link, homeUrl } from './lib/util.js';
import { header, footer, demoBarFor, initChrome, initReveal, initCursor, initLightbox, initCompare, films, initFilms, contact, initForm } from './lib/ui.js';
import * as S from './lib/sections.js';
import { caseStudy } from './lib/case.js';

const PROFILES = ['architect', 'photographer', 'engineer', 'contractor', 'consultant'];
const loaded = await Promise.all(PROFILES.map(id => import(`./data/${id}.js`).then(m => m.default)));
const d = loaded.find(x => x.id === profileId()) || loaded[0];
const app = $('#app');
const page = document.body.dataset.page;

function setMeta(title, desc, extra) {
  document.title = title;
  let m = $('meta[name=description]'); if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m); } m.content = desc;
  const set = (p, v) => { let t = $(`meta[property="${p}"]`); if (!t) { t = document.createElement('meta'); t.setAttribute('property', p); document.head.appendChild(t); } t.content = v; };
  set('og:title', title); set('og:description', desc); set('og:type', 'website'); if (extra?.image) set('og:image', extra.image);
  const ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.textContent = JSON.stringify(extra?.ld || {}); document.head.appendChild(ld);
}
const person = { '@type': 'Person', name: d.brand.name, jobTitle: d.brand.title, address: d.brand.location, email: d.contact.email };
const switcher = demoBarFor(loaded.map(x => ({ id: x.id, label: x.label })), d.id);
const sections = { hero: () => S.hero(d) + S.stats(d), work: () => S.work(d), films: () => films(d), about: () => S.about(d), services: () => S.services(d), trust: () => S.trust(d), contact: () => contact(d) };

if (page === 'home') {
  setMeta(d.seo.title, d.seo.description, { image: `https://images.unsplash.com/photo-${d.hero.image}?w=1200`, ld: { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: d.brand.studio, description: d.seo.description, founder: person, areaServed: d.contact.area } });
  app.innerHTML = `${switcher}${header(d, true)}<main id="main">${d.sections.map(s => sections[s]()).join('')}</main>${footer(d)}`;
  S.initIndexPreview(); S.initServices(); initFilms(d); initForm(d);
} else {
  const slug = new URLSearchParams(location.search).get('p');
  const p = d.projects.find(x => x.slug === slug);
  if (!p) {
    setMeta(`Project not found — ${d.brand.name}`, 'This project could not be found.');
    app.innerHTML = `${switcher}${header(d, false)}<main id="main" class="nf wrap"><p class="eyebrow">404</p><h1 class="cs-h">That project isn’t here.</h1><p><a class="btn" href="${homeUrl('#work')}">Back to all work</a></p></main>${footer(d)}`;
  } else {
    setMeta(`${p.title} — ${d.brand.name}`, p.summary, { image: `https://images.unsplash.com/photo-${p.cover}?w=1200`, ld: { '@context': 'https://schema.org', '@type': 'CreativeWork', name: p.title, description: p.summary, creator: person, locationCreated: p.location, dateCreated: p.year } });
    app.innerHTML = `${switcher}${header(d, false)}<main id="main">${caseStudy(d, p)}</main>${footer(d)}`;
    initCompare();
  }
}
document.documentElement.classList.add('ready');
initChrome(); initReveal(); initCursor(); initLightbox();
if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
