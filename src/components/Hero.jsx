import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { hero, site, videos } from '../data.js';
import { WA, WaIcon } from '../lib.jsx';

const CARDS = videos.map(v => ({ to: '/videos', yt: v.youtube, t: v.title, m: 'Short' }));

/* One carousel card: the thumbnail stays visible until YouTube reports the video is really playing. */
function Card({ c }) {
  const ifr = useRef(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const on = e => {
      if (!ifr.current || e.source !== ifr.current.contentWindow) return;
      let d = e.data; if (typeof d === 'string') { try { d = JSON.parse(d); } catch { return; } }
      if (d && (d.event === 'onStateChange' ? d.info === 1 : d.event === 'infoDelivery' && d.info && d.info.playerState === 1)) setPlaying(true);
    };
    addEventListener('message', on);
    const t = setTimeout(() => setPlaying(true), 9000);   /* never leave the card on a still forever */
    return () => { removeEventListener('message', on); clearTimeout(t); };
  }, []);
  const listen = () => ifr.current?.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*');
  return (
    <Link className="cc" to={c.to} aria-label={`${c.t} — ${c.m}`}>
      <span className="cc__in ph">
        <img className="ok cc__th" src={`https://i.ytimg.com/vi/${c.yt}/hqdefault.jpg`} alt="" referrerPolicy="no-referrer" onError={e => e.currentTarget.remove()} />
        <iframe ref={ifr} className={`cc__v ${playing ? 'is-on' : ''}`} title="" tabIndex={-1} aria-hidden="true" loading="lazy" onLoad={listen} allow="autoplay; encrypted-media" referrerPolicy="strict-origin-when-cross-origin"
          src={`https://www.youtube-nocookie.com/embed/${c.yt}?autoplay=1&mute=1&loop=1&playlist=${c.yt}&controls=0&playsinline=1&modestbranding=1&rel=0&disablekb=1&iv_load_policy=3&enablejsapi=1`} />
        <span className="cc__t"><i>{c.m}</i><b>{c.t}</b></span>
        <span className="cc__go" aria-hidden="true">↗</span>
      </span>
    </Link>
  );
}

export default function Hero() {
  const root = useRef(null), cyl = useRef(null), cutImg = useRef(null), colCanvas = useRef(null), pauseT = useRef(null);
  const [paused, setPausedState] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion:reduce)').matches);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  /* curved, moving card carousel + pointer parallax */
  useEffect(() => {
    const heroEl = root.current, cylEl = cyl.current;
    const cs = [...cylEl.querySelectorAll('.cc')];
    let off = 0, speed = pausedRef.current ? 0 : 1, target = 1, last = performance.now(), px = 0, vis = true, raf = 0;
    const over = e => { if (e.target.closest('.cc')) target = .12; };
    const out = () => { target = 1; };
    const foc = () => { target = 0; };
    const blur = () => { target = 1; };
    cylEl.addEventListener('pointerover', over); cylEl.addEventListener('pointerout', out);
    cs.forEach(c => { c.addEventListener('focus', foc); c.addEventListener('blur', blur); });
    const io = new IntersectionObserver(es => { vis = es[0].isIntersecting; });
    io.observe(heroEl);
    const frame = t => {
      const dt = Math.min(64, t - last); last = t;
      if (vis) {
        const W = cylEl.clientWidth, cw = cs[0].offsetWidth, step = Math.max(cw * 1.16, W * 1.2 / cs.length), total = step * cs.length, R = W * .78;
        if (!pausedRef.current) { speed += (target - speed) * Math.min(1, dt / 220); off -= dt * .045 * speed * (W / 1400 + .35); }
        else speed += (0 - speed) * Math.min(1, dt / 220);
        cylEl.style.perspectiveOrigin = `${50 + px * 6}% 50%`;
        cs.forEach((c, i) => {
          const x = (((i * step + off) % total) + total) % total - total / 2;
          const th = Math.max(-1.45, Math.min(1.45, x / R)), a = Math.abs(th);
          const tx = R * Math.sin(th) + px * -14 * (1 - a), tz = R * (1 - Math.cos(th)) * .7;
          c.style.transform = `translate3d(${tx.toFixed(1)}px,${(a * a * -10).toFixed(1)}px,${tz.toFixed(1)}px) rotateY(${(-th * 52).toFixed(1)}deg)`;
          const e = Math.max(0, a - .62);
          c.style.filter = e > 0 ? `blur(${(e * 9).toFixed(1)}px) brightness(${(1 - e * .75).toFixed(2)})` : 'none';
          c.style.opacity = a > 1.38 ? 0 : 1; c.style.pointerEvents = a > .98 ? 'none' : '';
          c.style.zIndex = Math.round(100 - a * 40);
        });
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const move = e => {
      const r = heroEl.getBoundingClientRect(); px = (e.clientX - r.left) / r.width * 2 - 1;
      const py = (e.clientY - r.top) / r.height * 2 - 1;
      heroEl.style.setProperty('--mx', px.toFixed(3)); heroEl.style.setProperty('--my', py.toFixed(3));
    };
    heroEl.addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      cylEl.removeEventListener('pointerover', over); cylEl.removeEventListener('pointerout', out);
      cs.forEach(c => { c.removeEventListener('focus', foc); c.removeEventListener('blur', blur); });
      heroEl.removeEventListener('pointermove', move);
    };
  }, []);

  /* colour reveal: a wobbling liquid blob of the original colour follows the cursor, only over the person */
  useEffect(() => {
    const heroEl = root.current, cut = cutImg.current, col = colCanvas.current, ctx = col.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let cv, cx, ready = false, bx = 0, by = 0, tx = 0, ty = 0, rad = 0, trad = 0, ph = 0, raf = 0, on = false, dpr = 1;
    const colourImg = new Image(); colourImg.src = cut.currentSrc || cut.src;
    const prep = () => {
      try {
        cv = document.createElement('canvas'); cv.width = 160; cv.height = Math.round(160 * cut.naturalHeight / cut.naturalWidth);
        cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(cut, 0, 0, cv.width, cv.height); cx.getImageData(0, 0, 1, 1); ready = true;
      } catch { ready = false; }
    };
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
        for (let i = 0; i <= N; i++) {
          const a = i / N * Math.PI * 2, r = rad * (1 + k * (.11 * Math.sin(3 * a + ph) + .07 * Math.sin(5 * a - ph * 1.4) + .05 * Math.sin(8 * a + ph * .8)));
          const x = bx + r * Math.cos(a), y = by + r * Math.sin(a); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.closePath(); ctx.fillStyle = '#000'; ctx.fill();
        ctx.globalCompositeOperation = 'source-in'; ctx.drawImage(colourImg, 0, 0, w, h); ctx.globalCompositeOperation = 'source-over';
      }
      raf = (rad > .6 || trad > 0) ? requestAnimationFrame(paint) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(paint); };
    const setOn = (v, e) => {
      if (v) {
        const r = cut.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top;
        if (!on) { if (col.width < 2 || Math.abs(col.width / dpr - r.width) > 2) sizeCanvas(); bx = tx; by = ty; }
        trad = Math.min(r.width, r.height) * .46;
      } else trad = 0;
      on = v; heroEl.classList.toggle('is-colour', v); kick();
    };
    const overFn = e => {
      const r = cut.getBoundingClientRect(), u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height;
      if (u < 0 || u > 1 || v < 0 || v > 1) return setOn(false, e);
      if (!ready) return setOn(true, e);
      setOn(cx.getImageData(Math.min(cv.width - 1, u * cv.width | 0), Math.min(cv.height - 1, v * cv.height | 0), 1, 1).data[3] > 40, e);
    };
    const move = e => { if (e.pointerType === 'mouse') overFn(e); };
    const leave = e => setOn(false, e);
    const down = e => {
      if (e.pointerType === 'mouse' || e.target.closest('a,button')) return;
      const r = cut.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
      if (on) return setOn(false, e);
      sizeCanvas(); tx = bx = e.clientX - r.left; ty = by = e.clientY - r.top; trad = Math.hypot(r.width, r.height); on = true; heroEl.classList.add('is-colour'); kick();
    };
    const resize = () => { if (on) sizeCanvas(); };
    heroEl.addEventListener('pointermove', move); heroEl.addEventListener('pointerleave', leave); heroEl.addEventListener('pointerdown', down);
    addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      heroEl.removeEventListener('pointermove', move); heroEl.removeEventListener('pointerleave', leave); heroEl.removeEventListener('pointerdown', down);
      removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section ref={root} className="hero3" id="hero" aria-label="Introduction">
      <div className="hero3__top">
        <span className="pill"><i className="dot" />{hero.status[0]} <em>/ {hero.status[1]}</em></span>
        <span className="pill pill--2">{hero.lives[0]} <em>/ {hero.lives[1]}</em></span>
      </div>
      <div ref={cyl} className="cyl" aria-label="Selected work. Each card is a link.">
        {CARDS.map((c, i) => (
          <Card key={i} c={c} />
        ))}
      </div>
      <div className="hero3__glow" aria-hidden="true" />
      <figure className="cut" aria-label={`Portrait of ${site.name}`}>
        <img ref={cutImg} src={`${import.meta.env.BASE_URL}img/ishfaq-cutout.webp`} alt={`${site.name}, photographer`} width="715" height="920" fetchPriority="high" />
        <canvas ref={colCanvas} className="cut__col" aria-hidden="true" />
        <figcaption className="cut__hint"><i />Hover to see colour</figcaption>
      </figure>
      <div className="hero3__l">
        <p className="mono">{hero.hello}</p>
        <h1>{hero.title[0]}<em>{hero.title[1]}</em></h1>
        <div className="hero3__btns">
          <Link className="cta" to="/contact">
            <span className="cta__ic" aria-hidden="true"><svg viewBox="0 0 24 12" width="22" height="11"><path d="M1 1l5 5-5 5M8 1l5 5-5 5M15 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></span>
            <span className="cta__t">{hero.cta}</span>
          </Link>
          <a className="roundwa" href={WA} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><WaIcon size={22} /></a>
        </div>
      </div>
      <div className="hero3__r"><p>“{hero.quote}”</p><span className="sig" aria-hidden="true">{hero.sig}</span></div>
      <button className={`pause${paused ? ' is-p' : ''}`} type="button" aria-pressed={paused} onClick={() => setPausedState(p => p)}>!
        <span className="pause__i" aria-hidden="true"><i /><i /></span><span ref={pauseT} className="pause__t">{paused ? 'Play' : 'Pause'}</span>
      </button>
    </section>
  );
}
