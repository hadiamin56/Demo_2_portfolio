import { site, intro, photos, videos, skills, services, clients, testimonials, work } from './data.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const U = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=72&w=${w}`;
const img = (id, alt = '', sizes = '100vw', eager = false) => `<img src="${U(id, 1000)}" srcset="${[480, 800, 1200, 1800].map(w => U(id, w) + ' ' + w + 'w').join(', ')}" sizes="${sizes}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" onload="this.classList.add('ok')">`;
const WA = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappHello)}`;
const waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.38A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.15 15.07l-.3-.18-3.1.82.83-3.02-.2-.31A8.1 8.1 0 0 1 12.04 3.8Zm-3.1 3.7c-.2 0-.5.07-.77.36-.26.3-1 1-1 2.4s1.03 2.8 1.18 3c.14.2 2 3.2 4.95 4.35 2.45.96 2.95.77 3.48.72.53-.05 1.7-.7 1.95-1.37.24-.68.24-1.27.17-1.4-.07-.12-.27-.2-.56-.34-.3-.15-1.7-.84-1.97-.94-.26-.1-.46-.15-.65.15-.2.3-.75.94-.92 1.13-.17.2-.34.22-.63.07-.3-.14-1.24-.46-2.35-1.45-.87-.77-1.45-1.72-1.62-2.01-.17-.3-.02-.45.13-.6.13-.13.3-.34.44-.5.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.65-1.57-.9-2.14-.23-.55-.47-.48-.65-.49h-.55Z"/></svg>';
const here = location.pathname.split('/').pop() || 'index.html';
const page = document.body.dataset.page;
const slugOf = () => new URLSearchParams(location.search).get('p');

const header = () => `<header class="hdr"><div class="wrap hdr__in"><a class="brand" href="index.html">${esc(site.name)}</a>
  <nav class="nav" aria-label="Primary">${site.nav.map(([n, h]) => `<a href="${h}" ${h === here || (here === 'client.html' && h === 'clients.html') ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
  <a class="btn btn--wa" href="${WA}" target="_blank" rel="noopener">WhatsApp</a>
  <button class="menu" aria-expanded="false" aria-controls="sheet"><span class="sr">Menu</span><i></i><i></i></button></div></header>
  <div class="sheet" id="sheet">${site.nav.map(([n, h]) => `<a href="${h}" ${h === here ? 'aria-current="page"' : ''}>${n}</a>`).join('')}<a class="btn btn--wa" href="${WA}" target="_blank" rel="noopener">Chat on WhatsApp</a></div>`;

const footer = () => `<footer class="ftr"><div class="wrap ftr__g">
  <div><h2>${esc(site.name)}</h2><p>${esc(site.role)}<br>${esc(site.location)}</p></div>
  <div><h2>Pages</h2><ul>${site.nav.map(([n, h]) => `<li><a href="${h}">${n}</a></li>`).join('')}</ul></div>
  <div><h2>Contact</h2><ul><li><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></li><li><a href="tel:${esc(site.phone.replace(/[^\d+]/g, ''))}">${esc(site.phone)}</a></li>${site.social.map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ul></div>
  <p class="ftr__mark" aria-hidden="true">${esc(site.name)}</p><p class="ftr__demo">Demo website. Names, clients and testimonials are fictional placeholders. Photography via Unsplash.</p></div></footer>
  <a class="wa" href="${WA}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${waIcon}<span>WhatsApp</span></a>`;

const photoBtn = (p, i, r) => `<button class="grid__it rv" data-lb="${i}" aria-label="Enlarge: ${esc(p.t)}"><span class="mat"><span class="ph" style="--r:${r}">${img(p.id, p.t, '(min-width:980px) 33vw, (min-width:560px) 50vw, 100vw')}</span></span><span class="cap"><i>No. ${String(i + 1).padStart(2, '0')}</i><b>${esc(p.t)}</b><span>${esc(p.place)}</span></span></button>`;
const RATIOS = ['4/5', '3/2', '4/5', '1/1', '3/4', '3/2'];
let secN = 0; const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
const sectionHead = (t, href, label) => `<div class="sec__h"><div><span class="num">${ROMAN[secN++ % 7]}</span><h2 class="h2">${t}</h2></div>${href ? `<a class="link" href="${href}">${label}</a>` : ''}</div>`;

const facade = v => `<button class="facade" data-play="${esc(v.youtube)}" data-title="${esc(v.title)}" aria-label="Play video: ${esc(v.title)}">${img(v.poster, '', '(min-width:900px) 50vw, 100vw')}<span class="facade__btn"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span><span class="facade__len">${esc(v.length)}</span></button>`;
const vidCard = v => `<article class="vid rv"><div class="mat"><div class="vid__frame">${facade(v)}</div></div><div class="vid__meta"><div><h2>${esc(v.title)}</h2><p>${esc(v.text)}</p></div><a class="link small" href="https://www.youtube.com/watch?v=${esc(v.youtube)}" target="_blank" rel="noopener">Open on YouTube</a></div></article>`;

const contactForm = () => `<form class="form" id="enq" novalidate>
  <fieldset><legend>What do you need?</legend><div class="chips">${['Commissioned shoot', 'Editorial', 'Prints', 'Workshop', 'Something else'].map((t, i) => `<label class="chip"><input type="radio" name="type" value="${t}" ${i === 0 ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset>
  <label>Your name<input name="name" autocomplete="name" required></label>
  <label>Email<input name="email" type="email" autocomplete="email" inputmode="email" required></label>
  <label>Phone / WhatsApp (optional)<input name="phone" type="tel" autocomplete="tel" inputmode="tel"></label>
  <label>Tell me about the project<textarea name="message" rows="5" required placeholder="Where, when, what you need…"></textarea></label>
  <div class="btns" style="margin-top:.4rem"><button class="btn" type="submit" data-via="email">Send by email</button><button class="btn btn--wa" type="submit" data-via="whatsapp">${waIcon.replace('<svg', '<svg width="18" height="18"')} Send on WhatsApp</button></div>
  <p class="status" id="st" role="status" aria-live="polite"></p></form>`;

/* ---------- pages ---------- */
const pages = {
  home: () => `<section class="hero"><div class="wrap hero__g"><figure class="hero__fig"><div class="mat mat--lg"><div class="ph">${img(intro.image, intro.alt, '(min-width:860px) 46vw, 100vw', true)}</div></div><figcaption class="plate"><span>Plate I</span><span>Highland morning, Isle of Skye</span><span>Edition 3 / 12</span></figcaption></figure>
    <div class="hero__txt"><p class="role"><span>${esc(site.role)}</span><span>${esc(site.location)}</span></p><h1 class="h1">${esc(intro.line).replace(/\*(.+?)\*/g, '<em>$1</em>')}</h1><p class="lead">${esc(intro.text)}</p>
    <div class="btns"><a class="btn" href="work.html">View my work</a><a class="btn btn--wa" href="${WA}" target="_blank" rel="noopener">${waIcon.replace('<svg', '<svg width="18" height="18"')} WhatsApp me</a></div>
    <div class="facts">${intro.facts.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div></div></div></section>
  <section class="sec"><div class="wrap">${sectionHead('Selected photographs', 'work.html', 'All work')}<div class="feature">${photos.slice(0, 3).map((p, i) => photoBtn(p, i, '4/5')).join('')}</div></div></section>
  <section class="sec"><div class="wrap">${sectionHead('Films', 'videos.html', 'All videos')}<div class="vids vids--two">${videos.slice(0, 2).map(vidCard).join('')}</div></div></section>
  <section class="sec"><div class="wrap">${sectionHead('What I do', 'about.html', 'More about me')}<div class="svc">${services.map(s => `<article class="rv"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></article>`).join('')}</div></div></section>
  <section class="sec"><div class="wrap">${sectionHead('Trusted by', 'clients.html', 'Client work')}<ul class="roll">${clients.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div></section>
  <section class="sec"><div class="wrap"><h2 class="h1" style="max-width:20ch">Have a place you want seen?</h2><div class="btns"><a class="btn" href="contact.html">Get in touch</a><a class="btn btn--wa" href="${WA}" target="_blank" rel="noopener">WhatsApp</a></div></div></section>`,

  work: () => `<section class="sec"><div class="wrap"><h1 class="h1">Work</h1><p class="lead" style="margin:.8rem 0 2rem">Landscape, travel, night and editorial photography. Tap any image to view it large.</p>
    <div class="filters" role="group" aria-label="Filter photographs">${['All', 'Landscape', 'Travel', 'Night', 'Editorial'].map((c, i) => `<button data-f="${c}" aria-pressed="${i === 0}">${c}</button>`).join('')}</div>
    <div class="grid" id="grid">${photos.map((p, i) => photoBtn(p, i, RATIOS[i % RATIOS.length])).join('')}</div></div></section>`,

  videos: () => `<section class="sec"><div class="wrap"><h1 class="h1">Videos</h1><p class="lead" style="margin:.8rem 0 2.4rem">Expedition films, behind-the-scenes and showreels.</p><div class="vids vids--feat">${videos.map(vidCard).join('')}</div>
    <p class="note">Videos load from YouTube (privacy-enhanced mode) only when you press play, so this page stays light and fast.</p></div></section>`,

  about: () => `<section class="sec"><div class="wrap two"><figure class="about__fig"><div class="mat"><div class="ph" style="aspect-ratio:4/5">${img(intro.image, '', '340px')}</div></div></figure><div><h1 class="h1">About</h1><p class="lead" style="margin-top:1rem">${esc(intro.text)}</p>
    <p style="margin-top:1rem;max-width:56ch;color:var(--mute)">I grew up on a fishing island above the Arctic Circle, where winter light lasts an hour and summer light never ends. Photography began as a way to understand it. Today I travel to places that make me stand still, and make pictures meant to be printed large and lived with.</p>
    <div class="facts">${intro.facts.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div></div></div></section>
  <section class="sec"><div class="wrap two"><h2 class="h2">Skills</h2><ul class="list">${skills.map(([t, d]) => `<li class="rv"><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ul></div></section>
  <section class="sec"><div class="wrap"><h2 class="h2" style="margin-bottom:1.6rem">Type of work I do</h2><div class="svc">${services.map(s => `<article class="rv"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p><ul>${s.pts.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join('')}</div></div></section>
  <section class="sec"><div class="wrap"><h2 class="h1" style="max-width:20ch">Let’s talk about your shoot.</h2><div class="btns"><a class="btn" href="contact.html">Contact me</a><a class="btn btn--wa" href="${WA}" target="_blank" rel="noopener">WhatsApp</a></div></div></section>`,

  clients: () => `<section class="sec"><div class="wrap"><h1 class="h1">Clients</h1><p class="lead" style="margin:.8rem 0 2rem">Brands, magazines and tourism boards I have worked with.</p><ul class="roll">${clients.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div></section>
  <section class="sec"><div class="wrap">${sectionHead('Client work')}<div class="cw">${work.map(w => `<a class="rv" href="client.html?p=${w.slug}"><span class="mat"><span class="ph" style="display:block;aspect-ratio:4/3">${img(w.cover, w.alt, '(min-width:760px) 50vw, 100vw')}</span></span><h3>${esc(w.title)}</h3><p>${esc(w.client)} · ${esc(w.type)} · ${esc(w.year)}</p></a>`).join('')}</div></div></section>
  <section class="sec"><div class="wrap">${sectionHead('Kind words')}<div class="quotes">${testimonials.map(t => `<figure class="rv"><blockquote class="quote">“${esc(t.q)}”</blockquote><p class="small">${esc(t.a)} · sample testimonial</p></figure>`).join('')}</div></div></section>`,

  client: () => {
    const i = work.findIndex(w => w.slug === slugOf()), w = work[i];
    if (!w) return `<section class="sec"><div class="wrap"><h1 class="h1">Project not found</h1><p style="margin-top:1rem"><a class="link" href="clients.html">Back to client work</a></p></div></section>`;
    const n = work[(i + 1) % work.length];
    document.title = `${w.title} — ${w.client} — ${site.name}`;
    return `<section class="sec"><div class="wrap"><p class="small"><a class="link" href="clients.html">Client work</a></p><h1 class="h1" style="margin-top:.8rem">${esc(w.title)}</h1><p class="lead" style="margin-top:.8rem">${esc(w.brief)}</p>
    <dl class="dl"><div><dt>Client</dt><dd>${esc(w.client)}</dd></div><div><dt>Location</dt><dd>${esc(w.place)}</dd></div><div><dt>Year</dt><dd>${esc(w.year)}</dd></div><div><dt>Type</dt><dd>${esc(w.type)}</dd></div></dl></div></section>
    <section class="wrap stack">${w.images.map(([id, c], k) => `<figure class="rv"><button class="mat" style="display:block;width:100%" data-lbw="${k}" aria-label="Enlarge: ${esc(c)}"><span class="ph" style="display:block;aspect-ratio:3/2">${img(id, c, '(min-width:1200px) 1100px, 100vw', k === 0)}</span></button><figcaption class="plate" style="padding-top:10px"><span>Plate ${ROMAN[k]}</span><span>${esc(c)}</span></figcaption></figure>`).join('')}</section>
    <section class="sec"><div class="wrap two"><h2 class="h2">What I delivered</h2><div><ul class="svc" style="display:block">${w.did.map(d => `<li style="font-size:1rem;padding:8px 0;border-top:1px solid var(--line)">${esc(d)}</li>`).join('')}</ul><p style="margin-top:1.6rem" class="lead"><b style="color:var(--ink);font-weight:500">Result.</b> ${esc(w.result)}</p></div></div>
    <div class="wrap"><a class="next" href="client.html?p=${n.slug}"><span>Next: ${esc(n.title)}</span><span aria-hidden="true">→</span></a></div></section>`;
  },

  contact: () => `<section class="sec"><div class="wrap"><h1 class="h1" style="max-width:18ch">Let’s talk about your project.</h1><p class="lead" style="margin:.8rem 0 2.4rem">Write, call, or send a WhatsApp. I reply within two working days, usually the same day.</p>
    <div class="cg"><div><ul class="info">
      <li><span>Email</span><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></li>
      <li><span>Phone</span><a href="tel:${esc(site.phone.replace(/[^\d+]/g, ''))}">${esc(site.phone)}</a></li>
      <li><span>WhatsApp</span><a href="${WA}" target="_blank" rel="noopener">Start a chat</a></li>
      <li><span>Based in</span>${esc(site.location)}</li><li><span>Hours</span>${esc(site.hours)}</li>
      <li><span>Follow</span><span style="display:flex;gap:16px;flex-wrap:wrap;color:var(--ink)">${site.social.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join('')}</span></li></ul>
      <div class="btns"><a class="btn btn--wa" href="${WA}" target="_blank" rel="noopener">${waIcon.replace('<svg', '<svg width="18" height="18"')} Chat on WhatsApp</a></div></div>${contactForm()}</div></div></section>`
};

document.body.insertAdjacentHTML('afterbegin', '<a class="skip" href="#main">Skip to content</a>');
$('#app').outerHTML = `${header()}<main id="main">${pages[page]()}</main>${footer()}`;

/* ---------- behaviour ---------- */
const mBtn = $('.menu'), sheet = $('#sheet');
mBtn.addEventListener('click', () => { const o = mBtn.getAttribute('aria-expanded') !== 'true'; mBtn.setAttribute('aria-expanded', o); sheet.classList.toggle('open', o); document.body.classList.toggle('lock', o); });
addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('open')) mBtn.click(); });

const els = $$('.rv');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
  els.forEach(e => io.observe(e));
} else els.forEach(e => e.classList.add('in'));

/* YouTube facade: iframe is only created on click */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-play]'); if (!b) return;
  b.parentElement.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.play)}?autoplay=1&rel=0&playsinline=1" title="${esc(b.dataset.title)}" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
});

/* Lightbox */
function lightbox(list, getBtns) {
  let items = list, i = 0, opener; const d = document.createElement('div'); d.className = 'lb'; d.hidden = true; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Photo viewer');
  d.innerHTML = '<div class="lb__top"><span class="lb__n"></span><button class="lb__x">Close ✕</button></div><div class="lb__img"><button class="lb__nav lb__prev" aria-label="Previous">←</button><img alt=""><button class="lb__nav lb__next" aria-label="Next">→</button></div><p class="lb__cap"></p>';
  document.body.appendChild(d); const im = $('img', d);
  const show = n => { i = (n + items.length) % items.length; const it = items[i]; im.classList.remove('ok'); im.src = U(it.id, 2000); im.alt = it.t; im.onload = () => im.classList.add('ok'); $('.lb__cap', d).textContent = it.place ? `${it.t} — ${it.place}` : it.t; $('.lb__n', d).textContent = `${i + 1} / ${items.length}`; };
  const close = () => { d.hidden = true; document.body.classList.remove('lb-open'); opener && opener.focus(); };
  const open = (n, o) => { opener = o; items = typeof list === 'function' ? list() : items; show(n); d.hidden = false; document.body.classList.add('lb-open'); $('.lb__x', d).focus(); };
  $('.lb__x', d).onclick = close; $('.lb__prev', d).onclick = () => show(i - 1); $('.lb__next', d).onclick = () => show(i + 1);
  d.addEventListener('click', e => { if (e.target === d || e.target.classList.contains('lb__img')) close(); });
  addEventListener('keydown', e => { if (d.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); });
  let sx = 0; d.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true }); d.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); });
  return open;
}
if (page === 'home' || page === 'work') {
  const visible = () => $$('[data-lb]').filter(b => !b.hidden).map(b => photos[+b.dataset.lb]);
  const open = lightbox(visible);
  document.addEventListener('click', e => { const b = e.target.closest('[data-lb]'); if (b) { const v = $$('[data-lb]').filter(x => !x.hidden); open(v.indexOf(b), b); } });
}
if (page === 'client') {
  const w = work.find(x => x.slug === slugOf());
  if (w) { const open = lightbox(() => w.images.map(([id, t]) => ({ id, t }))); document.addEventListener('click', e => { const b = e.target.closest('[data-lbw]'); if (b) open(+b.dataset.lbw, b); }); }
}
/* Work filters */
$$('[data-f]').forEach(b => b.addEventListener('click', () => {
  $$('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b));
  $$('[data-lb]').forEach(g => { g.hidden = b.dataset.f !== 'All' && photos[+g.dataset.lb].cat !== b.dataset.f; g.style.display = g.hidden ? 'none' : ''; });
}));

/* Contact form: email, WhatsApp or direct post */
const f = $('#enq');
if (f) {
  let via = 'email'; $$('[data-via]', f).forEach(b => b.addEventListener('click', () => { via = b.dataset.via; }));
  f.addEventListener('submit', async e => {
    e.preventDefault(); const st = $('#st'), v = Object.fromEntries(new FormData(f).entries());
    $$('[aria-invalid]', f).forEach(x => x.removeAttribute('aria-invalid'));
    const bad = $$('[required]', f).find(x => !x.value.trim() || (x.type === 'email' && !/^\S+@\S+\.\S+$/.test(x.value)));
    if (bad) { bad.setAttribute('aria-invalid', 'true'); bad.focus(); st.textContent = 'Please complete the highlighted field.'; st.className = 'status err'; return; }
    const text = `Hi ${site.name.split(' ')[0]}, I'm ${v.name}.\nEnquiry: ${v.type}\n\n${v.message}\n\nEmail: ${v.email}${v.phone ? '\nPhone: ' + v.phone : ''}`;
    if (via === 'whatsapp') { window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener'); st.textContent = 'Opening WhatsApp with your message ready to send.'; st.className = 'status ok'; return; }
    if (site.formEndpoint) {
      try { const r = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(v) }); if (!r.ok) throw 0; st.textContent = 'Thank you, your message has been sent.'; st.className = 'status ok'; f.reset(); return; } catch { st.textContent = 'Could not send directly, opening your email app instead.'; st.className = 'status err'; }
    }
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(v.type + ' enquiry from ' + v.name)}&body=${encodeURIComponent(text)}`;
    st.textContent = 'Your email app should open with the message ready to send.'; st.className = 'status ok';
  });
}
