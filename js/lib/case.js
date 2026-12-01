import { esc, img, arrow, projectUrl, homeUrl } from './util.js';
import { compare } from './ui.js';

const metaBar = p => `<dl class="cs-meta">${[['Client', p.client], ['Location', p.location], ['Year', p.year], ['Role', p.role], ['Timeline', p.timeline], ['Size', p.area], ['Status', p.status]].filter(x => x[1]).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
const lb = (g, i = 0, sizes) => `<button class="gal__btn" data-lb="${g.id}" data-cap="${esc(g.cap)}" data-alt="${esc(g.cap)}" aria-label="Enlarge: ${esc(g.cap)}">${img(g.id, g.cap, { sizes })}</button>`;
const gallery = (p, cls = '') => `<div class="gal ${cls}">${p.gallery.map((g, i) => `<figure class="gal__it gal__it--${g.span} imgr">${lb(g, i, g.span === 'full' ? '100vw' : '(min-width:900px) 50vw, 100vw')}<figcaption><span>Fig. ${String(i + 1).padStart(2, '0')}</span>${esc(g.cap)}</figcaption></figure>`).join('')}</div>`;
const results = p => p.results ? `<ul class="res">${p.results.map(r => `<li class="rv"><b>${esc(r.v)}<small>${esc(r.u || '')}</small></b><span>${esc(r.l)}</span></li>`).join('')}</ul>` : '';
const specs = p => `<table class="specs"><caption class="sr">Project specifications</caption><tbody>${p.specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>`;
const approach = p => `<ol class="steps">${p.approach.map((a, i) => `<li class="rv"><span class="steps__n">${String(i + 1).padStart(2, '0')}</span><div><h4>${esc(a.t)}</h4><p>${esc(a.d)}</p></div></li>`).join('')}</ol>`;
const progress = p => p.progress ? `<section class="cs-sec"><div class="wrap"><p class="eyebrow">Construction progress</p><ol class="prog">${p.progress.map(s => `<li class="rv"><figure class="imgr">${img(s.id, s.stage, { sizes: '(min-width:900px) 30vw, 85vw' })}</figure><time>${esc(s.date)}</time><h4>${esc(s.stage)}</h4><p>${esc(s.note)}</p></li>`).join('')}</ol></div></section>` : '';

export function related(d, p) {
  const i = d.projects.indexOf(p), others = d.projects.filter(x => x !== p);
  const next = d.projects[(i + 1) % d.projects.length];
  const rel = [d.projects[(i + 1) % d.projects.length], d.projects[(i + 2) % d.projects.length]].filter((x, k, a) => x !== p && a.indexOf(x) === k);
  return `<section class="cs-sec related"><div class="wrap"><p class="eyebrow">More work</p><div class="rel">${rel.map(r => `<a class="rel__it" href="${projectUrl(r)}"><figure class="imgr">${img(r.cover, r.alt, { sizes: '(min-width:900px) 45vw, 100vw' })}</figure><div><span>${r.n} · ${esc(r.type)}</span><h3>${esc(r.title)}</h3><em>${esc(r.location)} · ${esc(r.year)}</em></div></a>`).join('')}</div></div></section>
  <a class="next" href="${projectUrl(next)}"><span class="wrap next__in"><span>Next project<i>${next.n} / ${String(d.projects.length).padStart(2, '0')}</i></span><strong>${esc(next.title)}</strong>${arrow}</span></a>`;
}

const closing = d => `<section class="cs-cta"><div class="wrap"><h2>${esc(d.contact.heading)}</h2><a class="btn btn--lg" href="${homeUrl('#contact')}">Start a conversation ${arrow}</a></div></section>`;

export function caseStudy(d, p) {
  const crumbs = `<nav class="crumbs wrap" aria-label="Breadcrumb"><a href="${homeUrl('')}">${esc(d.brand.name)}</a><span aria-hidden="true">/</span><a href="${homeUrl('#work')}">Work</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.title)}</span></nav>`;
  if (p.caseType === 'gallery') return `${gallery_case(d, p)}`;
  if (p.caseType === 'technical') return technical(d, p, crumbs);
  return editorial(d, p, crumbs);
}

function editorial(d, p, crumbs) {
  return `<article class="cs cs--editorial">
  <header class="cs-hero"><figure class="cs-hero__img imgr in">${img(p.cover, p.alt, { eager: true, sizes: '100vw', w: 1800 })}</figure>
  <div class="wrap cs-hero__txt">${crumbs}<p class="eyebrow">${p.n} · ${esc(p.type)}</p><h1 class="cs-h">${esc(p.title)}</h1></div></header>
  <div class="wrap">${metaBar(p)}</div>
  <section class="cs-sec"><div class="wrap cs-intro"><p class="eyebrow">Overview</p><p class="cs-lede rv">${esc(p.overview)}</p><ul class="scope rv"><li class="eyebrow">Scope of work</li>${p.scope.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div></section>
  <section class="cs-sec"><div class="wrap">${gallery(p)}</div></section>
  <section class="cs-sec cs-two"><div class="wrap cs-two__g"><div class="cs-two__l"><p class="eyebrow">The challenge</p><p class="cs-chal rv">${esc(p.challenge)}</p></div><div class="cs-two__r"><p class="eyebrow">Approach &amp; execution</p>${approach(p)}</div></div></section>
  ${progress(p)}
  ${p.beforeAfter ? `<section class="cs-sec"><div class="wrap"><p class="eyebrow">Before &amp; after</p>${compare(p.beforeAfter)}</div></section>` : ''}
  <section class="cs-sec"><div class="wrap cs-two__g"><div class="cs-two__l"><p class="eyebrow">Specification</p></div><div class="cs-two__r">${specs(p)}</div></div></section>
  <section class="cs-sec"><div class="wrap"><p class="eyebrow">Final results</p>${results(p)}<p class="cs-out rv">${esc(p.outcome)}</p></div></section>
  ${related(d, p)}${closing(d)}</article>`;
}

function technical(d, p, crumbs) {
  return `<article class="cs cs--technical">
  <header class="cs-tech-head"><div class="wrap">${crumbs}<p class="eyebrow">${p.n} · ${esc(p.type)}</p><h1 class="cs-h">${esc(p.title)}</h1><p class="cs-lede">${esc(p.summary)}</p></div>
  <figure class="cs-hero__img cs-hero__img--short imgr in">${img(p.cover, p.alt, { eager: true, sizes: '100vw', w: 1800 })}</figure></header>
  <div class="wrap cs-tech"><aside class="sheetbox"><p class="eyebrow">Project data sheet</p>${[['Client', p.client], ['Location', p.location], ['Year', p.year], ['Role', p.role], ['Timeline', p.timeline], ['Size', p.area], ['Status', p.status]].filter(x => x[1]).map(([k, v]) => `<div class="kv"><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}<p class="eyebrow eyebrow--sp">Specification</p>${specs(p)}</aside>
  <div class="cs-tech__main">
    <section class="cs-blk"><h2 class="eyebrow">Overview</h2><p class="cs-lede rv">${esc(p.overview)}</p><ul class="scope rv">${p.scope.map(s => `<li>${esc(s)}</li>`).join('')}</ul></section>
    <section class="cs-blk"><h2 class="eyebrow">Challenge</h2><p class="cs-chal rv">${esc(p.challenge)}</p></section>
    <section class="cs-blk"><h2 class="eyebrow">Approach &amp; technical contribution</h2>${approach(p)}</section>
    <section class="cs-blk"><h2 class="eyebrow">Measured outcomes</h2>${results(p)}<p class="cs-out rv">${esc(p.outcome)}</p></section>
    <section class="cs-blk"><h2 class="eyebrow">Site &amp; documentation</h2>${gallery(p, 'gal--tech')}</section>
  </div></div>${related(d, p)}${closing(d)}</article>`;
}

function gallery_case(d, p) {
  return `<article class="cs cs--gallery">
  <header class="cs-plate wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="${homeUrl('')}">${esc(d.brand.name)}</a><span aria-hidden="true">/</span><a href="${homeUrl('#work')}">Work</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.title)}</span></nav>
  <h1 class="cs-h">${esc(p.title)}</h1><p class="cs-plate__meta"><span>${p.n}</span><span>${esc(p.type)}</span><span>${esc(p.location)}</span><span>${esc(p.year)}</span></p></header>
  <div class="wrap"><figure class="cs-plate__img imgr in">${img(p.cover, p.alt, { eager: true, sizes: '100vw', w: 1800 })}</figure></div>
  <section class="cs-sec"><div class="wrap cs-note"><p class="cs-lede rv">${esc(p.overview)}</p><dl class="film-notes rv">${p.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}<div><dt>Client</dt><dd>${esc(p.client)}</dd></div><div><dt>Duration</dt><dd>${esc(p.area || p.timeline)}</dd></div></dl></div></section>
  <section class="cs-sec cs-sec--flush">${gallery({ ...p, gallery: p.gallery.filter(g => g.id !== p.cover) }, 'gal--cine')}</section>
  <section class="cs-sec"><div class="wrap">${results(p)}<p class="cs-out rv">${esc(p.outcome)}</p></div></section>
  ${related(d, p)}${closing(d)}</article>`;
}
