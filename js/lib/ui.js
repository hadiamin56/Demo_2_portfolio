import { esc, $, $$, link, homeUrl, projectUrl, img, arrow, reduceMotion, profileId } from './util.js';

const LABELS = { work: 'Work', films: 'Films', about: 'About', services: 'Services', trust: 'Trust', contact: 'Contact' };
const ICONS = {
  work: '<path d="M4 5h16v14H4zM4 14l5-4 4 3 3-2 4 3" fill="none" stroke="currentColor" stroke-width="1.5"/>',
  films: '<path d="M4 5h16v14H4z M10 9l5 3-5 3z" fill="none" stroke="currentColor" stroke-width="1.5"/>',
  about: '<circle cx="12" cy="8" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6" fill="none" stroke="currentColor" stroke-width="1.5"/>',
  services: '<path d="M4 7h16M4 12h16M4 17h10" fill="none" stroke="currentColor" stroke-width="1.5"/>',
  contact: '<path d="M4 6h16v12H4zM4 7l8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.5"/>'
};

export function demoBarFor(profiles, current) {
  const items = profiles.map(p => `<a href="${esc(link('index.html').replace(/profile=[^&#]*/, 'profile=' + p.id))}" ${p.id === current ? 'aria-current="true"' : ''}>${esc(p.label)}</a>`).join('');
  return `<div class="demo"><span class="demo__l">Demo — same system, five professions</span><nav class="demo__tabs" aria-label="Switch demo profession">${items}</nav></div>`;
}

export function header(d, isHome) {
  const base = isHome ? '' : homeUrl('').replace(/#.*$/, '');
  const nav = d.sections.filter(s => ['work', 'films', 'about', 'services', 'contact'].includes(s) || s === 'trust').filter(s => s !== 'trust');
  const hrefFor = s => (isHome ? `#${s}` : homeUrl('#' + s));
  return `
  <header class="hdr" id="hdr">
    <a class="hdr__brand" href="${isHome ? '#top' : homeUrl('')}" aria-label="${esc(d.brand.name)} — home"><span class="hdr__mark">${esc(d.brand.mark)}</span><span class="hdr__name">${esc(d.brand.name)}</span></a>
    <nav class="hdr__nav" aria-label="Primary">${nav.map(s => `<a href="${hrefFor(s)}" data-spy="${s}">${LABELS[s]}</a>`).join('')}</nav>
    <a class="btn btn--sm hdr__cta" href="${hrefFor('contact')}">Start a conversation</a>
    <button class="hdr__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span class="sr">Menu</span><i></i><i></i></button>
  </header>
  <div class="sheet" id="sheet" hidden>
    <nav class="sheet__nav" aria-label="Menu">${['work', 'films', 'about', 'services', 'contact'].filter(s => d.sections.includes(s)).map((s, i) => `<a href="${hrefFor(s)}"><span>0${i + 1}</span>${LABELS[s]}</a>`).join('')}</nav>
    <div class="sheet__foot"><a href="mailto:${esc(d.contact.email)}">${esc(d.contact.email)}</a><a href="tel:${esc(d.contact.phone.replace(/\s/g, ''))}">${esc(d.contact.phone)}</a><span>${esc(d.brand.location)}</span></div>
  </div>
  <nav class="dock" aria-label="Quick navigation">
    ${['work', 'films', 'about'].filter(s => d.sections.includes(s)).map(s => `<a href="${hrefFor(s)}" data-spy="${s}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${ICONS[s]}</svg><span>${LABELS[s]}</span></a>`).join('')}
    <a class="dock__cta" href="${hrefFor('contact')}" data-spy="contact"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${ICONS.contact}</svg><span>Contact</span></a>
  </nav>`;
}

export function footer(d) {
  return `<footer class="ftr"><div class="wrap ftr__in">
    <span>© ${new Date().getFullYear()} ${esc(d.brand.studio)}</span>
    <span>${esc(d.brand.location)} · est. ${d.brand.since}</span>
    <a href="#top" data-top>Back to top ↑</a>
    <p class="ftr__demo">Demo portfolio by a web studio — all names, projects and testimonials are fictional placeholders. Photography © respective photographers via Unsplash.</p>
  </div></footer>`;
}

export function initChrome() {
  const btn = $('#menuBtn'), sheet = $('#sheet');
  const setMenu = open => { btn.setAttribute('aria-expanded', open); sheet.hidden = !open; document.body.classList.toggle('menu-open', open); };
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  sheet.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  const hdr = $('#hdr'); let last = 0;
  addEventListener('scroll', () => {
    const y = scrollY; hdr.classList.toggle('is-solid', y > 40);
    hdr.classList.toggle('is-hidden', y > last && y > 400 && !document.body.classList.contains('menu-open')); last = y;
  }, { passive: true });
  $$('[data-top]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' }); }));
  // scroll-spy
  const spy = $$('[data-spy]'); if (!spy.length) return;
  const targets = [...new Set(spy.map(a => a.dataset.spy))].map(id => document.getElementById(id)).filter(Boolean);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) spy.forEach(a => a.classList.toggle('is-active', a.dataset.spy === e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  targets.forEach(t => io.observe(t));
}

export function initReveal() {
  const els = $$('.rv, .imgr');
  if (reduceMotion() || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  els.forEach(e => io.observe(e));
  $$('[data-count]').forEach(el => {
    const to = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0;
    const o = new IntersectionObserver(([en]) => { if (!en.isIntersecting) return; o.disconnect(); const t0 = performance.now();
      const step = t => { const k = Math.min(1, (t - t0) / 1100); el.textContent = (to * (1 - Math.pow(1 - k, 3))).toFixed(dec); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); });
    o.observe(el);
  });
}

export function initCursor() {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches || reduceMotion()) return;
  const c = document.createElement('div'); c.className = 'cursor'; c.setAttribute('aria-hidden', 'true'); c.innerHTML = '<span></span>'; document.body.appendChild(c);
  let x = 0, y = 0, cx = 0, cy = 0, raf;
  const loop = () => { cx += (x - cx) * .22; cy += (y - cy) * .22; c.style.transform = `translate(${cx}px,${cy}px)`; raf = requestAnimationFrame(loop); };
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; if (!raf) { cx = x; cy = y; loop(); } c.classList.add('on'); }, { passive: true });
  document.addEventListener('pointerleave', () => c.classList.remove('on'));
  document.addEventListener('pointerover', e => {
    const t = e.target.closest('[data-cursor]'); const a = e.target.closest('a,button,input,textarea,label');
    c.classList.toggle('lbl', !!t); c.classList.toggle('lnk', !t && !!a);
    c.firstChild.textContent = t ? t.dataset.cursor : '';
  });
}

export function initLightbox() {
  const items = $$('[data-lb]'); if (!items.length) return;
  const dlg = document.createElement('div');
  dlg.className = 'lb'; dlg.hidden = true; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.setAttribute('aria-label', 'Image gallery');
  dlg.innerHTML = `<div class="lb__bar"><span class="lb__count"></span><button class="lb__x" aria-label="Close gallery">Close ✕</button></div><button class="lb__nav lb__prev" aria-label="Previous image">←</button><figure class="lb__fig"><img alt=""><figcaption></figcaption></figure><button class="lb__nav lb__next" aria-label="Next image">→</button>`;
  document.body.appendChild(dlg);
  let i = 0, opener = null; const im = $('img', dlg), cap = $('figcaption', dlg), cnt = $('.lb__count', dlg);
  const big = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=max&q=80&w=2200`;
  const show = n => { i = (n + items.length) % items.length; const it = items[i]; im.classList.remove('is-loaded'); im.src = big(it.dataset.lb); im.alt = it.dataset.alt || ''; im.onload = () => im.classList.add('is-loaded'); cap.textContent = it.dataset.cap || ''; cnt.textContent = `${String(i + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`; };
  const open = n => { opener = document.activeElement; show(n); dlg.hidden = false; document.body.classList.add('lb-open'); $('.lb__x', dlg).focus(); };
  const close = () => { dlg.hidden = true; document.body.classList.remove('lb-open'); opener && opener.focus(); };
  items.forEach((it, n) => it.addEventListener('click', () => open(n)));
  $('.lb__x', dlg).onclick = close; $('.lb__prev', dlg).onclick = () => show(i - 1); $('.lb__next', dlg).onclick = () => show(i + 1);
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.classList.contains('lb__fig')) close(); });
  addEventListener('keydown', e => { if (dlg.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'Tab') { const f = $$('button', dlg); const first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } } });
  let sx = 0; dlg.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); });
}

export function compare(ba) {
  return `<figure class="cmp rv" style="--pos:50%"><div class="cmp__stage">
    ${img(ba.after, ba.afterLabel || 'After', { sizes: '(min-width:900px) 90vw, 100vw', cls: 'cmp__img' })}
    <div class="cmp__before">${img(ba.before, ba.beforeLabel || 'Before', { sizes: '(min-width:900px) 90vw, 100vw', cls: 'cmp__img' })}</div>
    <span class="cmp__tag cmp__tag--b">${esc(ba.beforeLabel || 'Before')}</span><span class="cmp__tag cmp__tag--a">${esc(ba.afterLabel || 'After')}</span>
    <span class="cmp__handle" aria-hidden="true"></span>
    <input class="cmp__range" type="range" min="0" max="100" value="50" aria-label="Drag to compare ${esc(ba.beforeLabel || 'before')} and ${esc(ba.afterLabel || 'after')}">
  </div><figcaption>${esc(ba.cap || '')}</figcaption></figure>`;
}
export function initCompare() {
  $$('.cmp').forEach(c => { const r = $('.cmp__range', c); const set = () => c.style.setProperty('--pos', r.value + '%'); r.addEventListener('input', set); });
}

/* ---------- Films: lightweight YouTube facade ---------- */
export function films(d) {
  const f = d.films; if (!f || !f.items.length) return '';
  const a = f.items[0];
  return `<section class="sec films" id="films" aria-labelledby="films-h">
    <div class="wrap">
      <header class="sec__head rv"><p class="eyebrow">Films</p><h2 id="films-h" class="h2">${esc(f.title)}</h2><p class="sec__intro">${esc(f.intro)}</p></header>
      <div class="films__grid">
        <div class="player rv" id="player" data-index="0">
          <div class="player__frame" id="playerFrame">${playerFacade(a)}</div>
          <div class="player__meta"><div><p class="eyebrow" id="pKind">${esc(a.kind)}</p><h3 class="h3" id="pTitle">${esc(a.title)}</h3><p id="pNote">${esc(a.note || '')}</p></div><a class="yt" id="pLink" href="https://www.youtube.com/watch?v=${esc(a.id)}" target="_blank" rel="noopener">Open on YouTube ${arrow}</a></div>
        </div>
        <ol class="reel" aria-label="Film list">${f.items.map((v, i) => `<li><button class="reel__item ${i === 0 ? 'is-on' : ''}" data-i="${i}" aria-label="Select film: ${esc(v.title)}"><span class="reel__th">${img(v.poster, '', { sizes: '(min-width:900px) 160px, 40vw' })}<b>${esc(v.duration)}</b></span><span class="reel__tx"><i>${String(i + 1).padStart(2, '0')}</i><strong>${esc(v.title)}</strong><em>${esc(v.kind)}</em></span></button></li>`).join('')}</ol>
      </div>
      <p class="films__note">Videos load from YouTube (privacy-enhanced mode) only after you press play — nothing heavy is downloaded up front.</p>
    </div></section>`;
}
function playerFacade(v) {
  return `<button class="facade" data-play="${esc(v.id)}" data-cursor="Play" aria-label="Play film: ${esc(v.title)}">${img(v.poster, '', { sizes: '(min-width:900px) 62vw, 100vw', cls: 'facade__img' })}<span class="facade__dur">${esc(v.duration)}</span><span class="facade__btn"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span></button>`;
}
export function initFilms(d) {
  const root = $('#player'); if (!root) return;
  const items = d.films.items, frame = $('#playerFrame');
  const load = id => { const t = items.find(v => v.id === id)?.title || 'Film'; frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="${esc(t)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`; };
  frame.addEventListener('click', e => { const b = e.target.closest('[data-play]'); if (b) load(b.dataset.play); });
  $$('.reel__item').forEach(b => b.addEventListener('click', () => {
    const v = items[+b.dataset.i]; $$('.reel__item').forEach(x => x.classList.toggle('is-on', x === b));
    frame.innerHTML = playerFacade(v); $('#pKind').textContent = v.kind; $('#pTitle').textContent = v.title; $('#pNote').textContent = v.note || ''; $('#pLink').href = `https://www.youtube.com/watch?v=${v.id}`;
    if (matchMedia('(max-width:899px)').matches) root.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center' });
  }));
}

/* ---------- Contact ---------- */
export function contact(d) {
  const c = d.contact, tel = c.phone.replace(/[^\d+]/g, '');
  return `<section class="sec contact" id="contact" aria-labelledby="contact-h"><div class="wrap">
    <p class="eyebrow rv">Contact</p>
    <h2 class="contact__h rv" id="contact-h">${esc(c.heading)}</h2>
    <div class="contact__grid">
      <div class="contact__info rv">
        <p class="contact__sub">${esc(c.sub)}</p>
        <a class="contact__mail" href="mailto:${esc(c.email)}" data-cursor="Email">${esc(c.email)}</a>
        <ul class="contact__list">
          <li><span>Call</span><a href="tel:${esc(tel)}">${esc(c.phone)}</a></li>
          <li><span>WhatsApp</span><a href="https://wa.me/${esc(c.whatsapp)}?text=${encodeURIComponent('Hello, I found your portfolio and would like to talk about a project.')}" target="_blank" rel="noopener">Message on WhatsApp</a></li>
          <li><span>Studio</span><address>${esc(d.brand.location)}</address></li>
          <li><span>Service area</span>${esc(c.area)}</li>
          <li><span>Follow</span><span class="soc">${c.social.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}</span></li>
        </ul>
      </div>
      <form class="form rv" id="enq" novalidate>
        <fieldset><legend>What do you need?</legend><div class="chips">${c.types.map((t, i) => `<label class="chip"><input type="radio" name="type" value="${esc(t)}" ${i === 0 ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div></fieldset>
        <label class="fld"><span>Your name</span><input name="name" autocomplete="name" required></label>
        <label class="fld"><span>Email</span><input name="email" type="email" autocomplete="email" inputmode="email" required></label>
        <label class="fld"><span>Tell me about it</span><textarea name="message" rows="4" required placeholder="Location, timeline, anything that matters…"></textarea></label>
        <button class="btn btn--lg" type="submit">Send enquiry ${arrow}</button>
        <p class="form__status" id="enqStatus" role="status" aria-live="polite"></p>
      </form>
    </div></div></section>`;
}
export function initForm(d) {
  const f = $('#enq'); if (!f) return; const st = $('#enqStatus');
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const fd = new FormData(f), v = Object.fromEntries(fd.entries());
    const bad = [...f.querySelectorAll('[required]')].find(i => !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)));
    f.querySelectorAll('[aria-invalid]').forEach(i => i.removeAttribute('aria-invalid'));
    if (bad) { bad.setAttribute('aria-invalid', 'true'); bad.focus(); st.textContent = 'Please complete the highlighted field.'; st.className = 'form__status err'; return; }
    const body = `${v.message}\n\n— ${v.name} (${v.email})\nEnquiry type: ${v.type}`;
    if (d.contact.formEndpoint) {
      st.textContent = 'Sending…'; st.className = 'form__status';
      try { const r = await fetch(d.contact.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(v) }); if (!r.ok) throw 0; st.textContent = 'Thank you — your message has arrived. I will reply within two working days.'; st.className = 'form__status ok'; f.reset(); return; }
      catch { st.textContent = 'Could not send just now — opening your email app instead.'; st.className = 'form__status err'; }
    }
    location.href = `mailto:${d.contact.email}?subject=${encodeURIComponent(`${v.type} enquiry — ${v.name}`)}&body=${encodeURIComponent(body)}`;
    st.textContent = 'Your email app should open with the message ready to send. (Set formEndpoint in the data file to post directly.)'; st.className = 'form__status ok';
  });
}
