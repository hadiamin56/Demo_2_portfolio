import { esc, img, arrow, projectUrl, homeUrl } from './util.js';

const lines = (arr) => arr.map((l, i) => `<span class="ln"><span style="--i:${i}">${esc(l)}</span></span>`).join('');
const ctas = (d, h) => `<div class="cta"><a class="btn btn--lg" href="#work">${esc(h.cta.primary)} ${arrow}</a><a class="btn btn--ghost btn--lg" href="#contact">${esc(h.cta.secondary)}</a></div>`;
const facts = h => `<ul class="facts">${h.facts.map(([k, v]) => `<li><span>${esc(k)}</span><b>${esc(v)}</b></li>`).join('')}</ul>`;

export function hero(d) {
  const h = d.hero, b = d.brand;
  const fig = (cls = '', sizes = '100vw') => `<figure class="hero__fig ${cls}">${img(h.image, h.alt, { eager: true, sizes, w: 1600 })}<figcaption>${esc(h.caption)}</figcaption></figure>`;
  const common = `<p class="eyebrow">${esc(h.kicker)}</p>`;
  switch (h.variant) {
    case 'quiet': return `<section class="hero hero--quiet" id="top"><div class="wrap">
      <figure class="quiet__fig">${img(h.image, h.alt, { eager: true, sizes: '(min-width:1200px) 1100px, 100vw', w: 1800 })}</figure>
      <p class="quiet__cap"><span>${esc(h.caption)}</span><span>${esc(h.kicker)}</span></p>
      <div class="quiet__txt"><div><h1>${esc(b.name)}</h1><p>${esc(b.title)}</p></div><p>${esc(h.intro)}</p><p class="quiet__links"><a href="#work">${esc(h.cta.primary)}</a><a href="#contact">${esc(h.cta.secondary)}</a></p></div></div></section>`;
    case 'plate': return `<section class="hero hero--plate" id="top"><div class="wrap"><div class="plate__top"><span>${esc(h.kicker)}</span><span>${esc(h.caption)}</span></div>
      <figure class="plate__fig">${img(h.image, h.alt, { eager: true, sizes: '(min-width:900px) 82vw, 100vw', w: 1800 })}</figure>
      <h1 class="plate__name ln"><span style="--i:0">${esc(b.name)}</span></h1>
      <div class="plate__cols"><p class="hero__st">${esc(h.headline.join(' '))}</p><p class="hero__intro">${esc(h.intro)}</p>${ctas(d, h)}</div></div></section>`;
    case 'cinema': return `<section class="hero hero--cinema" id="top"><figure class="hero__bg">${img(h.image, h.alt, { eager: true, sizes: '100vw', w: 1800 })}</figure><div class="hero__shade"></div>
      <div class="wrap hero__in"><p class="eyebrow">${esc(h.kicker)}</p><h1 class="hero__h">${lines(h.headline)}</h1>
      <div class="hero__row"><div><p class="hero__st">${esc(h.statement)}</p>${ctas(d, h)}</div>${facts(h)}</div></div><span class="hero__cap">${esc(h.caption)}</span></section>`;
    case 'spec': return `<section class="hero hero--spec" id="top"><div class="wrap hero__in">
      <div class="hero__l">${common}<h1 class="hero__h">${lines(h.headline)}</h1><p class="hero__st">${esc(h.statement)}</p><p class="hero__intro">${esc(h.intro)}</p>${ctas(d, h)}</div>
      <div class="hero__r">${fig('hero__fig--dim', '(min-width:900px) 46vw, 100vw')}${facts(h)}</div></div></section>`;
    case 'proof': return `<section class="hero hero--proof" id="top"><div class="hero__l">${fig('', '(min-width:900px) 50vw, 100vw')}<span class="badge"><b>${d.stats[0].v}</b><i>${esc(d.stats[0].l)}</i></span></div>
      <div class="hero__r"><div>${common}<h1 class="hero__h">${lines(h.headline)}</h1><p class="hero__st">${esc(h.statement)}</p><p class="hero__intro">${esc(h.intro)}</p>${ctas(d, h)}</div>${facts(h)}</div></section>`;
    case 'statement': return `<section class="hero hero--statement" id="top"><div class="wrap hero__in">${common}
      <h1 class="hero__h"><span class="ln"><span style="--i:0">${esc(h.headline[0])}</span></span><span class="ln"><span style="--i:1">${esc(h.headline[1])} <span class="pill" role="img" aria-label="${esc(h.alt)}">${img(h.image, '', { eager: true, sizes: '30vw' })}</span></span></span><span class="ln"><span style="--i:2"><em>${esc(h.headline[2])}</em></span></span></h1>
      <div class="hero__row"><p class="hero__st">${esc(h.statement)}</p><p class="hero__intro">${esc(h.intro)}</p><div>${ctas(d, h)}${facts(h)}</div></div></div></section>`;
    default: return `<section class="hero hero--editorial" id="top"><div class="wrap hero__in">${common}
      <h1 class="hero__h">${lines(h.headline)}</h1>
      <div class="hero__grid"><div class="hero__txt"><p class="hero__st">${esc(h.statement)}</p><p class="hero__intro">${esc(h.intro)}</p>${ctas(d, h)}</div>${fig('', '(min-width:900px) 40vw, 100vw')}</div>${facts(h)}</div></section>`;
  }
}

export function stats(d) {
  if (!d.stats || !d.stats.length) return '';
  return `<section class="stats" aria-label="At a glance"><div class="wrap"><ul>${d.stats.map(s => `<li class="rv"><b><span data-count="${s.v}" data-dec="${s.d || 0}">${s.v}</span>${s.u ? esc(s.u) : ''}</b><span>${esc(s.l)}</span></li>`).join('')}</ul></div></section>`;
}

const meta = p => `<dl class="meta"><div><dt>Type</dt><dd>${esc(p.type)}</dd></div><div><dt>Location</dt><dd>${esc(p.location)}</dd></div><div><dt>Year</dt><dd>${esc(p.year)}</dd></div><div><dt>Role</dt><dd>${esc(p.role)}</dd></div></dl>`;

export function work(d) {
  const L = d.workLayout, P = d.projects;
  const head = `<header class="sec__head wrap rv"><p class="eyebrow">Selected work</p><h2 class="h2" id="work-h">${d.projects.length} projects, each with its own story.</h2></header>`;
  let body = '';
  if (L === 'gallery') {
    body = `<div class="wrap"><div class="mosaic">${P.map((p, i) => `<a class="mo mo--${i % 4}" href="${projectUrl(p)}"><figure class="imgr">${img(p.cover, p.alt, { sizes: '(min-width:900px) 60vw, 100vw' })}</figure><div class="mo__cap"><span>${p.n}</span><strong>${esc(p.title)}</strong><em>${esc(p.location)} · ${esc(p.year)}</em></div></a>`).join('')}</div></div>`;
  } else if (L === 'index') {
    body = `<div class="wrap"><ol class="ix">${P.map(p => `<li><a class="ix__row rv" href="${projectUrl(p)}" data-prev="${esc(p.cover)}"><span class="ix__n">${p.n}</span><span class="ix__th">${img(p.cover, '', { sizes: '96px' })}</span><span class="ix__t"><strong>${esc(p.title)}</strong><em>${esc(p.summary)}</em></span><span class="ix__m">${esc(p.type)}</span><span class="ix__m">${esc(p.location)}</span><span class="ix__y">${esc(p.year)}</span><span class="ix__a">${arrow}</span></a></li>`).join('')}</ol></div><div class="ixprev" id="ixprev" aria-hidden="true"></div>`;
  } else {
    body = P.map(p => {
      const sec = p.gallery[0] ? `<figure class="wk__img2 imgr">${img(p.gallery[0].id, '', { sizes: '(min-width:900px) 24vw, 0px' })}</figure>` : '';
      return `<article class="wk wk--${p.layout}" id="p-${p.slug}"><a class="wk__link" href="${projectUrl(p)}" aria-label="${esc(p.title)} — view case study">
        <span class="wk__n">${p.n}</span>
        <figure class="wk__img imgr">${img(p.cover, p.alt, { sizes: p.layout === 'wide' ? '100vw' : '(min-width:900px) 55vw, 100vw' })}</figure>
        <div class="wk__txt"><h3 class="wk__t">${esc(p.title)}</h3><p class="wk__sum">${esc(p.summary)}</p>${meta(p)}<ul class="tags">${p.scope.map(s => `<li>${esc(s)}</li>`).join('')}</ul><span class="more">Read the case study ${arrow}</span></div>${sec}
      </a></article>`;
    }).join('');
  }
  return `<section class="sec work work--${L}" id="work" aria-labelledby="work-h">${head}${body}</section>`;
}

export function initIndexPreview() {
  const box = document.getElementById('ixprev'); if (!box || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  const im = document.createElement('img'); im.alt = ''; box.appendChild(im);
  document.querySelectorAll('.ix__row').forEach(r => {
    r.addEventListener('pointerenter', () => { im.src = `https://images.unsplash.com/photo-${r.dataset.prev}?auto=format&fit=crop&q=70&w=700&h=860`; box.classList.add('on'); });
    r.addEventListener('pointerleave', () => box.classList.remove('on'));
    r.addEventListener('pointermove', e => { box.style.transform = `translate(${e.clientX + 28}px, ${e.clientY - 150}px)`; });
  });
}

export function about(d) {
  const a = d.about;
  return `<section class="sec about" id="about" aria-labelledby="about-h"><div class="wrap">
    <p class="eyebrow rv">About</p>
    <div class="about__top"><h2 class="about__h rv" id="about-h">${esc(a.headline)}</h2>
      <div class="about__body rv"><figure class="about__fig imgr">${img(a.portrait, a.portraitAlt, { sizes: '(min-width:900px) 24vw, 70vw' })}<figcaption>${esc(d.brand.name)} — ${esc(d.brand.title)}</figcaption></figure><p class="lede">${esc(a.intro)}</p></div></div>
    <div class="about__phil"><h3 class="eyebrow">Philosophy</h3><ol>${a.philosophy.map(([t, x], i) => `<li class="rv"><span>0${i + 1}</span><h4>${esc(t)}</h4><p>${esc(x)}</p></li>`).join('')}</ol></div>
    <div class="about__cols">
      <div><h3 class="eyebrow">Career</h3><ol class="tl">${a.timeline.map(([y, t]) => `<li class="rv"><time>${esc(y)}</time><span>${esc(t)}</span></li>`).join('')}</ol></div>
      <div><h3 class="eyebrow">Expertise</h3><p class="exp rv">${a.expertise.map(x => `<span>${esc(x)}</span>`).join('')}</p>
        <h3 class="eyebrow eyebrow--sp">Qualifications</h3><ul class="quals rv">${a.quals.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    </div></div></section>`;
}

export function services(d) {
  const s = d.services;
  return `<section class="sec services" id="services" aria-labelledby="services-h"><div class="wrap">
    <header class="sec__head rv"><p class="eyebrow">Services</p><h2 class="h2" id="services-h">${esc(s.title)}</h2><p class="sec__intro">${esc(s.intro)}</p></header>
    <ul class="svc">${s.items.map((it, i) => `<li class="svc__it ${i === 0 ? 'is-open' : ''}"><h3><button class="svc__btn" aria-expanded="${i === 0}" aria-controls="svc-${i}"><span class="svc__n">${esc(it.n)}</span><span class="svc__t">${esc(it.t)}</span><span class="svc__pm" aria-hidden="true"></span></button></h3>
      <div class="svc__panel" id="svc-${i}" role="region"><div class="svc__in"><div class="svc__tx"><p>${esc(it.d)}</p><ul>${it.pts.map(p => `<li>${esc(p)}</li>`).join('')}</ul><a class="more" href="#contact">Discuss this ${arrow}</a></div><figure class="svc__fig">${img(it.image, '', { sizes: '(min-width:900px) 32vw, 90vw' })}</figure></div></div></li>`).join('')}</ul></div></section>`;
}
export function initServices() {
  document.querySelectorAll('.svc__btn').forEach(b => b.addEventListener('click', () => {
    const li = b.closest('.svc__it'), open = b.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('.svc__it').forEach(x => { x.classList.remove('is-open'); x.querySelector('.svc__btn').setAttribute('aria-expanded', 'false'); });
    if (!open) { li.classList.add('is-open'); b.setAttribute('aria-expanded', 'true'); }
  }));
}

export function trust(d) {
  const t = d.trust;
  return `<section class="sec trust" id="trust" aria-labelledby="trust-h"><div class="wrap">
    <header class="sec__head rv"><p class="eyebrow">Credibility</p><h2 class="h2" id="trust-h">Trusted by people who keep their promises.</h2></header>
    <p class="demo-note rv">${esc(t.note)}</p>
    <ul class="clients rv" aria-label="Selected clients">${t.clients.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
    <div class="trust__cols">
      <div class="rv"><h3 class="eyebrow">Recognition</h3><ul class="awards">${t.awards.map(([y, a, w]) => `<li><time>${esc(y)}</time><span>${esc(a)}</span><em>${esc(w)}</em></li>`).join('')}</ul></div>
      <div class="rv"><h3 class="eyebrow">Certifications</h3><ul class="chips2">${t.certs.map(c => `<li>${esc(c)}</li>`).join('')}</ul><h3 class="eyebrow eyebrow--sp">Affiliations</h3><ul class="chips2 chips2--q">${t.affiliations.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
    </div>
    <div class="quotes">${t.testimonials.map(q => `<figure class="quote rv"><blockquote>“${esc(q.q)}”</blockquote><figcaption>${esc(q.a)} <span>${esc(q.r)}</span></figcaption></figure>`).join('')}</div>
  </div></section>`;
}
