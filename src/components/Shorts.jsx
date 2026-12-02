import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { videos } from '../data.js';

const n = videos.length;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const sgn = Math.sign;

/** Where a card sits for a (fractional) slot offset p: 0 = centre, ±1 = first neighbour… */
function slot(p) {
  const a = Math.abs(p);
  const x = sgn(p) * (a <= 1 ? .8 * a : a <= 2 ? .8 + .56 * (a - 1) : 1.36 + .34 * (a - 2));
  const opacity = a <= 1 ? 1 - .2 * a : a <= 2 ? .8 - .4 * (a - 1) : Math.max(0, .4 * (1 - (a - 2) / .6));
  return { x, ry: -clamp(p, -2, 2) * 36, z: -Math.min(a, 3) * 130, s: 1 - Math.min(a, 2) * .1, o: opacity, blur: Math.min(a, 2.5) * 1.4, br: 1 - Math.min(a, 2.5) * .12, a };
}

function useStars(wrapRef, canvasRef) {
  useEffect(() => {
    const wrap = wrapRef.current, cvs = canvasRef.current, ctx = cvs.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let stars = [], dp = 1, raf = 0, vis = false;
    const fit = () => {
      dp = Math.min(2, devicePixelRatio || 1); cvs.width = wrap.clientWidth * dp; cvs.height = wrap.clientHeight * dp;
      stars = Array.from({ length: Math.round(wrap.clientWidth / 14) }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.5 + .4, p: Math.random() * 6.28, s: Math.random() * 1.2 + .4, v: Math.random() * .00002 + .000005 }));
    };
    const paint = t => {
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      for (const s of stars) {
        s.y -= s.v * 16; if (s.y < 0) s.y = 1;
        ctx.globalAlpha = reduce ? .5 : .25 + .75 * (.5 + .5 * Math.sin(t / 1000 * s.s + s.p));
        ctx.fillStyle = s.r > 1.3 ? '#bcd0ff' : '#fff'; ctx.beginPath(); ctx.arc(s.x * cvs.width, s.y * cvs.height, s.r * dp, 0, 6.283); ctx.fill();
      }
      raf = !reduce && vis ? requestAnimationFrame(paint) : 0;
    };
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(paint); });
    io.observe(wrap); fit(); addEventListener('resize', fit); raf = requestAnimationFrame(paint);
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', fit); };
  }, [wrapRef, canvasRef]);
}

export default function Shorts() {
  const wrap = useRef(null), stars = useRef(null), stage = useRef(null);
  const [act, setAct] = useState(0);
  const [drag, setDrag] = useState(0);      // live finger/mouse offset in px
  const [dragging, setDragging] = useState(false);
  const [playing, setPlaying] = useState(-1);
  const [step, setStep] = useState(240);
  const gesture = useRef(null), dragged = useRef(false);
  useStars(wrap, stars);

  useEffect(() => {
    const fit = () => setStep((stage.current?.querySelector('.ph3')?.offsetWidth || 240) * .8);
    fit(); addEventListener('resize', fit); return () => removeEventListener('resize', fit);
  }, []);

  const go = useCallback(i => { setAct(((i % n) + n) % n); setPlaying(-1); }, []);
  const next = () => go(act + 1), prev = () => go(act - 1);

  /* One pointer gesture handler for the whole stage: drag follows the finger, release decides. */
  const down = e => {
    if (e.target.closest('.cf__nav')) return;
    gesture.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: false, lock: null };
  };
  const move = e => {
    const g = gesture.current; if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (!g.lock) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      g.lock = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (g.lock === 'x') { stage.current.setPointerCapture(e.pointerId); setDragging(true); }
    }
    if (g.lock === 'x') { g.moved = true; setDrag(dx); }
  };
  const up = e => {
    const g = gesture.current; if (!g || g.id !== e.pointerId) return;
    gesture.current = null;
    if (g.lock === 'x') {
      const dx = e.clientX - g.x, v = dx / Math.max(1, performance.now() - g.t);
      setDragging(false); setDrag(0); dragged.current = true; setTimeout(() => { dragged.current = false; }, 60);
      if (Math.abs(dx) > 45 || Math.abs(v) > .45) {
        const jump = Math.abs(dx) > step * 1.6 ? 2 : 1;
        go(act + (dx < 0 ? jump : -jump));
      }
    }
  };
  const cancel = () => { gesture.current = null; setDragging(false); setDrag(0); };
  const key = e => { if (e.key === 'ArrowRight') { next(); e.preventDefault(); } if (e.key === 'ArrowLeft') { prev(); e.preventDefault(); } };
  const tilt = e => {
    if (e.pointerType !== 'mouse' || dragging) return;
    const r = stage.current.getBoundingClientRect();
    stage.current.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
    stage.current.style.setProperty('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
  };

  return (
    <section ref={wrap} id="shorts" aria-label="Films" className="relative isolate mx-2 my-2 overflow-hidden rounded-panel bg-[#090B1C] py-12 text-white sm:mx-3 md:py-16">
      <div className="absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
        <i className="aurora left-[-10%] top-[-26%] w-[52vw] bg-blue" />
        <i className="aurora right-[-8%] top-[8%] w-[42vw] bg-[#8A5CFF] [animation-delay:-7s]" />
        <i className="aurora bottom-[-34%] left-[28%] w-[38vw] bg-[#FF9D3C] opacity-35! [animation-delay:-12s]" />
      </div>
      <canvas ref={stars} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />

      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
        <div className="mb-2 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-[#9db4ff]!">{n} Shorts</p>
            <h2 className="mt-2 font-medium leading-[1.02] tracking-[-.04em]" style={{ fontSize: 'clamp(1.7rem,3.2vw,2.7rem)' }}>
              Films, <em className="shine-text not-italic">in motion</em>
            </h2>
          </div>
          <Link className="pill-link border-white/20! bg-white/10! text-white! hover:bg-white! hover:text-[#0b0d1e]!" to="/videos">All videos →</Link>
        </div>
      </div>

      <div
        ref={stage} role="group" aria-roledescription="carousel" aria-label="Shorts" tabIndex={0}
        className="cf relative select-none outline-none [perspective:1500px] [touch-action:pan-y] focus-visible:outline-2 focus-visible:outline-[#9db4ff]"
        onPointerDown={down} onPointerMove={e => { move(e); tilt(e); }} onPointerUp={up} onPointerCancel={cancel} onKeyDown={key} onClickCapture={e => { if (dragged.current) { e.stopPropagation(); e.preventDefault(); } }}
      >
        <div className="absolute inset-0 [transform-style:preserve-3d]">
          {videos.map((v, i) => {
            let d = ((i - act) % n + n) % n; if (d > n / 2) d -= n;
            const p = d + drag / step, s = slot(p), active = d === 0;
            return (
              <article
                key={v.youtube} aria-label={v.title} aria-hidden={!active}
                onClick={() => { if (!active && !gesture.current) go(i); }}
                className={`ph3 ${active ? 'is-active' : 'cursor-pointer'} ${dragging ? 'transition-none!' : ''}`}
                style={{
                  transform: `translate3d(${s.x * (step / .8)}px,0,${s.z}px) rotateY(${s.ry}deg) scale(${s.s})`,
                  opacity: s.o, filter: s.a > .02 ? `blur(${s.blur.toFixed(2)}px) brightness(${s.br.toFixed(2)})` : 'none',
                  zIndex: Math.round(20 - s.a * 4), visibility: s.o <= .01 ? 'hidden' : 'visible',
                }}
              >
                <div className="ph3__dev">
                  <span className="ph3__notch" />
                  <div className="ph3__scr">
                    <img src={`https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={e => e.currentTarget.remove()} />
                    {playing === i ? (
                      <>
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtube)}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
                          title={v.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                          allowFullScreen referrerPolicy="strict-origin-when-cross-origin"
                        />
                        {/* transparent rails on top of the player so a swipe is never swallowed by the iframe */}
                        <span className="ph3__rail left-0" /><span className="ph3__rail right-0" />
                      </>
                    ) : (
                      <button type="button" className="ph3__play" tabIndex={active ? 0 : -1} aria-label={`Play ${v.title}`} onClick={() => active && setPlaying(i)}>
                        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
                      </button>
                    )}
                  </div>
                </div>
                <p className="ph3__t"><i>{String(i + 1).padStart(2, '0')}</i>{v.title}</p>
              </article>
            );
          })}
        </div>
        <button type="button" className="cf__nav left-3 sm:left-6" onClick={prev} aria-label="Previous short">←</button>
        <button type="button" className="cf__nav right-3 sm:right-6" onClick={next} aria-label="Next short">→</button>
      </div>

      <div className="mt-2 flex flex-col items-center gap-3.5">
        <div className="flex gap-2">
          {videos.map((v, i) => (
            <button key={v.youtube} type="button" aria-label={`Show ${v.title}`} aria-current={i === act} onClick={() => go(i)}
              className={`h-2.5 rounded-full transition-all duration-500 ${i === act ? 'w-8 bg-gradient-to-r from-[#7aa0ff] to-[#c3a8ff]' : 'w-2.5 bg-white/30'}`} />
          ))}
        </div>
        <p className="font-mono text-[.68rem] uppercase tracking-[.08em] text-white/55">Swipe, drag or use the arrow keys</p>
      </div>
    </section>
  );
}
