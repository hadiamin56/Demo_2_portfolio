import { site, intro, photos, videos, skills, services, clients, testimonials, work, hero, ticker, stats, process, kit, packages, faqs } from './data.js';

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
let secN = 0; const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'];
const sectionHead = (t, href, label) => `<div class="sec__h"><div><span class="num">${ROMAN[secN++ % 15]}</span><h2 class="h2">${t}</h2></div>${href ? `<a class="link" href="${href}">${label}</a>` : ''}</div>`;

const facade = v => `<button class="facade" data-play="${esc(v.youtube)}" data-title="${esc(v.title)}" aria-label="Play video: ${esc(v.title)}"><img src="https://i.ytimg.com/vi/${esc(v.youtube)}/hqdefault.jpg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()"><span class="facade__tag">${esc(v.kind)}</span><span class="facade__btn"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span></button>`;
const embed = v => `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtube)}?rel=0&playsinline=1&modestbranding=1" title="${esc(v.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
const vidCard = v => `<article class="vid rv"><div class="mat"><div class="vid__frame">${embed(v)}</div></div><div class="vid__meta"><h2>${esc(v.title)}</h2><a class="link small" href="https://www.youtube.com/shorts/${esc(v.youtube)}" target="_blank" rel="noopener">Open on YouTube</a></div></article>`;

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
  home: () => {
    const ph = n => photos[n];
    const cards = [['w', 0], ['p', 2], ['w', 1], ['p', 8], ['w', 2], ['p', 12], ['w', 3], ['p', 9]].map(([k, n]) => k === 'w'
      ? { href: `client.html?p=${work[n].slug}`, id: work[n].cover, t: work[n].title, m: work[n].client }
      : { href: 'work.html', id: ph(n).id, t: ph(n).t, m: ph(n).place });
    const card = c => `<a class="cc" href="${c.href}" aria-label="${esc(c.t)} — ${esc(c.m)}"><span class="cc__in ph"><img src="${U(c.id, 640)}" alt="" decoding="async" onload="this.classList.add('ok')"><span class="cc__t"><i>${esc(c.m)}</i><b>${esc(c.t)}</b></span><span class="cc__go" aria-hidden="true">↗</span></span></a>`;
    const tick = [...ticker, ...ticker].map(t => `<span>${esc(t)}</span>`).join('');
    const mosaic = [0, 1, 8, 3, 5, 2, 4, 6, 7].map((n, k) => { const p = photos[n]; return `<button class="tile t${k + 1}" data-lb="${n}" aria-label="Enlarge: ${esc(p.t)}"><span class="ph">${img(p.id, p.t, '(min-width:900px) 40vw, 60vw', k === 0)}</span><span class="tile__cap"><i>No. ${String(n + 1).padStart(2, '0')}</i><b>${esc(p.t)}</b><span>${esc(p.place)}</span></span></button>`; }).join('');
    const svcImg = [0, 8, 1, 5];
    const waI = waIcon.replace('<svg', '<svg width="18" height="18"');
    return `<section class="hero3" id="hero" aria-label="Introduction">
  <div class="hero3__top"><span class="pill"><i class="dot"></i>${esc(hero.status[0])} <em>/ ${esc(hero.status[1])}</em></span><span class="pill pill--2">${esc(hero.lives[0])} <em>/ ${esc(hero.lives[1])}</em></span></div>
  <div class="cyl" aria-label="Selected work. Each card is a link.">${cards.map(card).join('')}</div>
  <div class="hero3__bg" aria-hidden="true">${site.name.split(' ').map(esc).join('<br>')}</div><div class="sticker" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="stk" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"/></defs><text><textPath href="#stk" textLength="276" lengthAdjust="spacing">Available worldwide ✦ Booking 2026 ✦ </textPath></text></svg><b>✦</b></div><div class="hero3__glow" aria-hidden="true"></div>
  <figure class="cut" aria-label="Portrait of ${esc(site.name)}"><img src="img/ishfaq-cutout.webp" alt="${esc(site.name)}, photographer" width="715" height="920" fetchpriority="high"><canvas class="cut__col" aria-hidden="true"></canvas><figcaption class="cut__hint"><i></i>Hover to see colour</figcaption></figure>
  <div class="hero3__l"><p class="mono">${esc(hero.hello)}</p><h1>${hero.title.map((t, i) => i ? `<em>${esc(t)}</em>` : esc(t)).join('')}</h1><div class="hero3__btns"><a class="cta" href="contact.html"><span class="cta__ic" aria-hidden="true"><svg viewBox="0 0 24 12" width="22" height="11"><path d="M1 1l5 5-5 5M8 1l5 5-5 5M15 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></span><span class="cta__t">${esc(hero.cta)}</span></a><a class="roundwa" href="${WA}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${waIcon}</a></div></div>
  <div class="hero3__r"><p>“${esc(hero.quote)}”</p><span class="sig" aria-hidden="true">${esc(hero.sig)}</span></div>
  <button class="pause" type="button" aria-pressed="false"><span class="pause__i" aria-hidden="true"><i></i><i></i></span><span class="pause__t">Pause</span></button>
</section>
<div class="strip" aria-hidden="true"><div class="strip__in">${[...photos, ...photos].map((p, i) => `<span class="frame"><img src="${U(p.id, 480)}" alt="" loading="lazy" decoding="async"><i>${String(i % photos.length + 1).padStart(2, '0')}A</i></span>`).join('')}</div></div><div class="tick" aria-hidden="true"><div class="tick__in">${tick}</div></div>
<section class="wrap stats3" aria-label="At a glance">${stats.map(([a, b]) => `<div class="rv"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</section>
<section class="sec sec--tight"><div class="wrap about3"><figure class="about3__fig rv"><div class="mat mat--lg"><div class="ph" style="aspect-ratio:4/5">${img(intro.image, intro.alt, '(min-width:900px) 38vw, 90vw')}</div></div><figcaption class="badge" aria-hidden="true"><b>Est.</b><span>2012</span></figcaption></figure>
  <div class="about3__tx"><p class="role"><span>${esc(site.role)}</span><span>${esc(site.location)}</span></p><h2 class="h1">${esc(intro.line).replace(/\*(.+?)\*/g, '<em>$1</em>')}</h2><p class="lead">${esc(intro.text)}</p>
    <p class="body2">I grew up on a fishing island above the Arctic Circle, where winter light lasts an hour and summer light never ends. Photography began as a way to understand it. Today I travel to places that make me stand still.</p>
    <ul class="tags">${skills.map(s => `<li>${esc(s[0])}</li>`).join('')}</ul>
    <div class="btns"><a class="btn" href="about.html">More about me</a><a class="btn btn--wa" href="${WA}" target="_blank" rel="noopener">${waI} WhatsApp me</a></div></div></div></section>
<section class="sec sec--tight sec--flush"><div class="wrap">${sectionHead('Selected work', 'work.html', 'See all photographs')}</div><div class="mosaic-sec"><div class="mosaic">${mosaic}</div></div></section>
<section class="sec sec--paper"><div class="wrap">${sectionHead('What I do', 'about.html', 'Full details')}<div class="bento">${services.map((s, i) => `<article class="bc rv"><div class="bc__img ph">${img(ph(svcImg[i]).id, '', '(min-width:1060px) 25vw, (min-width:760px) 50vw, 100vw')}<span class="bc__n">0${i + 1}</span></div><div class="bc__b"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p><ul>${s.pts.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></article>`).join('')}</div></div></section>
<section class="sec sec--dark"><div class="wrap">${sectionHead('How we work together')}<ol class="steps">${process.map(([t, d], i) => `<li class="rv"><span class="steps__n">0${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol></div></section>
<section class="sec"><div class="wrap">${sectionHead('Client projects', 'clients.html', 'All client work')}<div class="proj">${work.map(w => `<a class="pj rv" href="client.html?p=${w.slug}"><span class="mat"><span class="ph" style="aspect-ratio:16/10">${img(w.cover, w.alt, '(min-width:760px) 45vw, 100vw')}</span><span class="pj__stat"><b>${esc(w.stat[0])}</b><span>${esc(w.stat[1])}</span></span></span><span class="pj__m"><span class="pj__tags"><i>${esc(w.type)}</i><i>${esc(w.year)}</i><i>${esc(w.place)}</i></span><h3>${esc(w.title)}</h3><p>${esc(w.client)}</p><span class="pj__go">View project ↗</span></span></a>`).join('')}</div></div></section>
<section class="sec stage" id="shorts" aria-label="Films"><div class="stage__bg" aria-hidden="true"><i></i><i></i><i></i></div><canvas class="stars" aria-hidden="true"></canvas><div class="wrap">${(secN++, '')}<div class="stage__head"><div><p class="mono">${videos.length} Shorts</p><h2 class="h2">Films, <em>in motion</em></h2></div><a class="link" href="videos.html">All videos</a></div>
<div class="cf" role="group" aria-roledescription="carousel" aria-label="Shorts" tabindex="0"><div class="cf__track">${videos.map((v, i) => `<article class="ph3" data-i="${i}" data-id="${esc(v.youtube)}" aria-label="${esc(v.title)}"><div class="ph3__dev"><span class="ph3__notch"></span><div class="ph3__scr"><img src="https://i.ytimg.com/vi/${esc(v.youtube)}/hqdefault.jpg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()"><span class="ph3__play" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span></div></div><p class="ph3__t"><i>${String(i + 1).padStart(2, '0')}</i>${esc(v.title)}</p></article>`).join('')}</div>
<button class="cf__nav cf__prev" type="button" aria-label="Previous short">←</button><button class="cf__nav cf__next" type="button" aria-label="Next short">→</button></div>
<div class="cf__foot"><div class="cf__dots">${videos.map((v, i) => `<button type="button" data-d="${i}" aria-label="Show ${esc(v.title)}"></button>`).join('')}</div><p class="cf__hint">Drag, swipe or use the arrow keys</p></div></div></section>
<section class="sec"><div class="wrap two3"><div>${sectionHead('Skills')}<ul class="meters">${skills.map(([t, d, v]) => `<li class="rv"><div><b>${esc(t)}</b><span>${v}%</span></div><i style="--p:${v}%"></i><p>${esc(d)}</p></li>`).join('')}</ul></div>
  <div>${sectionHead('In the bag')}<ul class="kit">${kit.map(([t, d]) => `<li class="rv"><span>${esc(t)}</span><b>${esc(d)}</b></li>`).join('')}</ul><div class="polaroid rv"><div class="mat"><div class="ph" style="aspect-ratio:5/4">${img(ph(11).id, ph(11).t, '(min-width:900px) 36vw, 90vw')}</div></div><span class="plate"><span>Plate</span><span>${esc(ph(11).t)}</span></span></div></div></div></section>
<section class="sec sec--paper"><div class="wrap">${sectionHead('Trusted by', 'clients.html', 'Client work')}<div class="logos" aria-label="Clients"><div class="logos__in">${[...clients, ...clients].map(c => `<span>${esc(c)}</span>`).join('')}</div></div>
  <div class="quotes3">${testimonials.map(t => `<figure class="tq rv"><span class="tq__m" aria-hidden="true">“</span><blockquote>${esc(t.q)}</blockquote><figcaption><i aria-hidden="true">${esc(t.a[0])}</i><span>${esc(t.a)}<br><small>sample testimonial</small></span></figcaption></figure>`).join('')}</div></div></section>
<section class="sec"><div class="wrap">${sectionHead('Packages', 'contact.html', 'Ask for a quote')}<div class="pk">${packages.map(k => `<article class="pk__c rv${k.hot ? ' pk__c--hot' : ''}">${k.hot ? '<em class="pk__flag">Most booked</em>' : ''}<h3>${esc(k.n)}</h3><p class="pk__p">${esc(k.p)}</p><p class="pk__d">${esc(k.d)}</p><ul>${k.pts.map(x => `<li>${esc(x)}</li>`).join('')}</ul><a class="btn ${k.hot ? '' : 'btn--ghost'}" href="contact.html">Enquire</a></article>`).join('')}</div><p class="note">Sample pricing for demonstration. Every project is quoted individually.</p></div></section>
<section class="sec sec--tight sec--flush"><div class="wrap">${sectionHead('On Instagram', site.social[0][1], '@' + site.name.toLowerCase().replace(/\s+/g, '.'))}</div><div class="ig">${[3, 6, 2, 12, 5, 9].map(n => `<a class="ig__t" href="${esc(site.social[0][1])}" target="_blank" rel="noopener" aria-label="${esc(ph(n).t)} on Instagram"><span class="ph">${img(ph(n).id, ph(n).t, '(min-width:900px) 17vw, 34vw')}</span><span class="ig__o" aria-hidden="true">♡ ↗</span></a>`).join('')}</div></section>
<section class="sec"><div class="wrap faq3"><div>${sectionHead('Questions')}<p class="lead">Can’t find your answer? Write or send a WhatsApp, I reply within two working days.</p></div><div class="faq">${faqs.map(([q, a], i) => `<details class="rv" ${i === 0 ? 'open' : ''}><summary>${esc(q)}<span aria-hidden="true"></span></summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>
<section class="cta3"><div class="wrap"><p class="mono">${esc(site.hours)}</p><h2>Have a place you want <em>seen?</em></h2><div class="btns"><a class="btn btn--inv" href="contact.html">Get in touch</a><a class="btn btn--wa btn--inv2" href="${WA}" target="_blank" rel="noopener">${waI} WhatsApp</a></div><ul class="cta3__i"><li><span>Email</span><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></li><li><span>Phone</span><a href="tel:${esc(site.phone.replace(/[^\d+]/g, ''))}">${esc(site.phone)}</a></li><li><span>Based in</span>${esc(site.location)}</li></ul></div></section>`;
  },

  work: () => `<section class="sec"><div class="wrap"><h1 class="h1">Work</h1><p class="lead" style="margin:.8rem 0 2rem">Landscape, travel, night and editorial photography. Tap any image to view it large.</p>
    <div class="filters" role="group" aria-label="Filter photographs">${['All', 'Landscape', 'Travel', 'Night', 'Editorial'].map((c, i) => `<button data-f="${c}" aria-pressed="${i === 0}">${c}</button>`).join('')}</div>
    <div class="grid" id="grid">${photos.map((p, i) => photoBtn(p, i, RATIOS[i % RATIOS.length])).join('')}</div></div></section>`,

  videos: () => `<section class="sec"><div class="wrap"><h1 class="h1">Videos</h1><p class="lead" style="margin:.8rem 0 2.4rem">Short films and reels. Tap play to watch.</p><div class="vids vids--shorts vids--s3">${videos.map(vidCard).join('')}</div>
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

/* Hero: curved moving cards + colour-on-hover cut-out */
const heroEl = $('#hero');
if (heroEl) {
  const cyl = $('.cyl', heroEl), cs = $$('.cc', cyl), cut = $('.cut img', heroEl), pauseB = $('.pause', heroEl);
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let off = 0, speed = reduce ? 0 : 1, target = speed, paused = reduce, last = performance.now(), px = 0, py = 0, vis = true;
  const setPaused = p => { paused = p; pauseB.setAttribute('aria-pressed', p); $('.pause__t', pauseB).textContent = p ? 'Play' : 'Pause'; pauseB.classList.toggle('is-p', p); };
  setPaused(reduce);
  pauseB.addEventListener('click', () => setPaused(!paused));
  cyl.addEventListener('pointerover', e => { if (e.target.closest('.cc')) target = .12; });
  cyl.addEventListener('pointerout', () => { target = 1; });
  cs.forEach(c => c.addEventListener('focus', () => { target = 0; })); cs.forEach(c => c.addEventListener('blur', () => { target = 1; }));
  new IntersectionObserver(es => { vis = es[0].isIntersecting; }, { threshold: 0 }).observe(heroEl);
  const frame = t => {
    const dt = Math.min(64, t - last); last = t;
    if (vis) {
      const W = cyl.clientWidth, cw = cs[0].offsetWidth, step = cw * 1.16, total = step * cs.length, R = W * .78;
      if (!paused) { speed += ((target) - speed) * Math.min(1, dt / 220); off -= dt * .045 * speed * (W / 1400 + .35); } else speed += (0 - speed) * Math.min(1, dt / 220);
      cyl.style.perspectiveOrigin = `${50 + px * 6}% 50%`;
      cs.forEach((c, i) => {
        let x = (((i * step + off) % total) + total) % total - total / 2;
        const th = Math.max(-1.45, Math.min(1.45, x / R * 1.0)), a = Math.abs(th);
        const tx = R * Math.sin(th) + px * -14 * (1 - a), tz = R * (1 - Math.cos(th)) * .7;
        c.style.transform = `translate3d(${tx.toFixed(1)}px,${(a * a * -10).toFixed(1)}px,${tz.toFixed(1)}px) rotateY(${(-th * 52).toFixed(1)}deg)`;
        const e = Math.max(0, a - .62); c.style.filter = e > 0 ? `blur(${(e * 9).toFixed(1)}px) brightness(${(1 - e * .75).toFixed(2)})` : 'none';
        c.style.opacity = a > 1.38 ? 0 : 1; c.style.pointerEvents = a > .98 ? 'none' : '';
        c.style.zIndex = Math.round(100 - a * 40);
      });
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  /* pointer parallax */
  heroEl.addEventListener('pointermove', e => { const r = heroEl.getBoundingClientRect(); px = (e.clientX - r.left) / r.width * 2 - 1; py = (e.clientY - r.top) / r.height * 2 - 1; heroEl.style.setProperty('--mx', px.toFixed(3)); heroEl.style.setProperty('--my', py.toFixed(3)); });
  /* colour reveal: a wobbling liquid blob of the original colour grows from the cursor, only while it is over the person */
  const col = $('.cut__col', heroEl), ctx = col.getContext('2d');
  let cv, cx, ready = false, bx = 0, by = 0, tx = 0, ty = 0, rad = 0, trad = 0, ph = 0, raf = 0, on = false, dpr = 1;
  const prep = () => { try { cv = document.createElement('canvas'); cv.width = 160; cv.height = Math.round(160 * cut.naturalHeight / cut.naturalWidth); cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(cut, 0, 0, cv.width, cv.height); cx.getImageData(0, 0, 1, 1); ready = true; } catch { ready = false; } };
  cut.complete ? prep() : cut.addEventListener('load', prep);
  const sizeCanvas = () => { const r = cut.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); col.width = Math.round(r.width * dpr); col.height = Math.round(r.height * dpr); };
  const paint = t => {
    const w = col.width / dpr, h = col.height / dpr;
    bx += (tx - bx) * .2; by += (ty - by) * .2;
    rad += (trad - rad) * (trad > rad ? .09 : .14); ph = t / 520;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, col.width, col.height);
    if (rad > .6) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.beginPath();
      const k = reduce ? 0 : 1, N = 90;
      for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2, r = rad * (1 + k * (.11 * Math.sin(3 * a + ph) + .07 * Math.sin(5 * a - ph * 1.4) + .05 * Math.sin(8 * a + ph * .8))); const x = bx + r * Math.cos(a), y = by + r * Math.sin(a); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.closePath(); ctx.fillStyle = '#000'; ctx.fill();
      ctx.globalCompositeOperation = 'source-in'; ctx.drawImage(colourImg, 0, 0, w, h); ctx.globalCompositeOperation = 'source-over';
    }
    if (rad > .6 || trad > 0) raf = requestAnimationFrame(paint); else raf = 0;
  };
  const colourImg = new Image(); colourImg.src = cut.currentSrc || cut.src;
  const kick = () => { if (!raf) raf = requestAnimationFrame(paint); };
  const setOn = (v, e) => {
    if (v) {
      const r = cut.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top;
      if (!on) { if (col.width < 2 || Math.abs(col.width / dpr - r.width) > 2) sizeCanvas(); bx = tx; by = ty; }
      trad = Math.min(r.width, r.height) * .46;
    } else trad = 0;
    on = v; heroEl.classList.toggle('is-colour', v); kick();
  };
  const over = e => {
    const r = cut.getBoundingClientRect(), u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height;
    if (u < 0 || u > 1 || v < 0 || v > 1) return setOn(false, e);
    if (!ready) return setOn(true, e);
    setOn(cx.getImageData(Math.min(cv.width - 1, u * cv.width | 0), Math.min(cv.height - 1, v * cv.height | 0), 1, 1).data[3] > 40, e);
  };
  heroEl.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') over(e); });
  heroEl.addEventListener('pointerleave', e => setOn(false, e));
  heroEl.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' || e.target.closest('a,button')) return;
    const r = cut.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
    if (on) return setOn(false, e);
    sizeCanvas(); tx = bx = e.clientX - r.left; ty = by = e.clientY - r.top; trad = Math.hypot(r.width, r.height); on = true; heroEl.classList.add('is-colour'); kick();
  });
  addEventListener('resize', () => { if (on) sizeCanvas(); });
}

/* Shorts stage: 3D coverflow, starfield, in-page players */
const stageEl = $('#shorts');
if (stageEl) {
  const cf = $('.cf', stageEl), cards = $$('.ph3', cf), dots = $$('.cf__dots button', stageEl), n = cards.length;
  const reduceM = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let act = 0, seen = false, timer = 0;
  const layout = () => {
    const W = cards[0].offsetWidth;
    cards.forEach((c, i) => {
      let d = ((i - act + n * 1.5) % n) - n / 2 + (n % 2 ? 0 : 0); d = Math.round(d);
      if (d < -Math.floor(n / 2) + (n % 2 ? 0 : 1) - 1) d += n;
      const ad = Math.abs(d), s = Math.sign(d);
      const x = s * (ad === 1 ? .8 : ad === 2 ? 1.36 : 1.7) * W;
      c.style.transform = `translate3d(${x}px,0,${-ad * 130}px) rotateY(${-s * Math.min(ad, 2) * 36}deg) scale(${1 - Math.min(ad, 2) * .1})`;
      c.style.opacity = ad > 2 ? 0 : ad === 0 ? 1 : ad === 1 ? .8 : .4;
      c.style.filter = ad ? `blur(${ad * 1.4}px) brightness(${1 - ad * .12})` : 'none';
      c.style.zIndex = 10 - ad; c.style.visibility = ad > 2 ? 'hidden' : 'visible';
      c.classList.toggle('is-active', ad === 0); c.setAttribute('aria-hidden', ad ? 'true' : 'false');
    });
    dots.forEach((b, i) => b.setAttribute('aria-current', i === act));
  };
  const mount = () => {
    cards.forEach((c, i) => {
      const scr = $('.ph3__scr', c), f = $('iframe,.ph3__out', scr), on = i === act && seen;
      if (on && !f) {
        scr.insertAdjacentHTML('beforeend', window.__PREVIEW__
          ? `<a class="ph3__out" href="https://www.youtube.com/shorts/${c.dataset.id}" target="_blank" rel="noopener">Watch on YouTube ↗</a>`
          : `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(c.dataset.id)}?rel=0&playsinline=1&modestbranding=1" title="${esc($('.ph3__t', c).textContent)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`);
        c.classList.add('is-live');
      } else if (!on && f) { f.remove(); c.classList.remove('is-live'); }
    });
  };
  const go = i => { act = ((i % n) + n) % n; layout(); clearTimeout(timer); timer = setTimeout(mount, 420); };
  layout(); addEventListener('resize', layout);
  $('.cf__prev', stageEl).onclick = () => go(act - 1); $('.cf__next', stageEl).onclick = () => go(act + 1);
  dots.forEach((b, i) => b.addEventListener('click', () => go(i)));
  cards.forEach((c, i) => c.addEventListener('click', e => { if (i !== act) { e.preventDefault(); go(i); } }));
  cf.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { go(act + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { go(act - 1); e.preventDefault(); } });
  /* drag / swipe */
  let sx = null; cf.addEventListener('pointerdown', e => { if (!e.target.closest('iframe,a,button')) sx = e.clientX; });
  addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 55) go(act + (dx < 0 ? 1 : -1)); });
  /* gentle tilt of the active phone */
  cf.addEventListener('pointermove', e => { const r = cf.getBoundingClientRect(); cf.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3)); cf.style.setProperty('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3)); });
  /* mount the player only once the stage is on screen */
  let vis = false;
  new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && !seen) { seen = true; mount(); } }, { threshold: .25 }).observe(stageEl);
  /* starfield */
  const cvs = $('.stars', stageEl), cx2 = cvs.getContext('2d'); let stars = [], dp = 1;
  const fit = () => { dp = Math.min(2, devicePixelRatio || 1); cvs.width = stageEl.clientWidth * dp; cvs.height = stageEl.clientHeight * dp; stars = Array.from({ length: Math.round(stageEl.clientWidth / 14) }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.5 + .4, p: Math.random() * 6.28, s: Math.random() * 1.2 + .4, v: Math.random() * .00002 + .000005 })); };
  const paintStars = t => {
    cx2.clearRect(0, 0, cvs.width, cvs.height);
    stars.forEach(s => { s.y -= s.v * 16; if (s.y < 0) s.y = 1; const a = .25 + .75 * (.5 + .5 * Math.sin(t / 1000 * s.s + s.p)); cx2.globalAlpha = reduceM ? .5 : a; cx2.fillStyle = s.r > 1.3 ? '#bcd0ff' : '#fff'; cx2.beginPath(); cx2.arc(s.x * cvs.width, s.y * cvs.height, s.r * dp, 0, 6.283); cx2.fill(); });
    if (!reduceM && vis) requestAnimationFrame(paintStars); else if (!reduceM) setTimeout(() => requestAnimationFrame(paintStars), 400);
  };
  fit(); addEventListener('resize', fit); requestAnimationFrame(paintStars);
}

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
