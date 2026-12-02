import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { U } from '../lib.jsx';

const Ctx = createContext(() => {});
export const useLightbox = () => useContext(Ctx);

export function LightboxProvider({ children }) {
  const [state, setState] = useState(null); // { items, i }
  const opener = useRef(null), sx = useRef(0);
  const open = useCallback((items, i, el) => { opener.current = el || document.activeElement; setState({ items, i }); }, []);
  const close = useCallback(() => { setState(null); opener.current?.focus?.(); }, []);
  const step = useCallback(d => setState(s => s && { ...s, i: (s.i + d + s.items.length) % s.items.length }), []);

  useEffect(() => {
    if (!state) return;
    document.body.classList.add('lock');
    const k = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    addEventListener('keydown', k);
    return () => { document.body.classList.remove('lock'); removeEventListener('keydown', k); };
  }, [state, close, step]);

  const it = state && state.items[state.i];
  return (
    <Ctx.Provider value={open}>
      {children}
      {it && (
        <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-[90] flex flex-col bg-bg/97 backdrop-blur-md"
          onClick={e => { if (e.target === e.currentTarget || e.target.dataset.bg) close(); }}
          onTouchStart={e => { sx.current = e.touches[0].clientX; }}
          onTouchEnd={e => { const dx = e.changedTouches[0].clientX - sx.current; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); }}>
          <div className="flex items-center justify-between p-4 font-mono text-[.75rem]">
            <span>{state.i + 1} / {state.items.length}</span>
            <button className="pill-link" autoFocus onClick={close}>Close ✕</button>
          </div>
          <div data-bg="1" className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-16">
            <button className="absolute left-2 z-10 grid size-11 place-items-center rounded-full border border-line bg-white" aria-label="Previous" onClick={() => step(-1)}>←</button>
            <img key={it.id} className="max-h-full max-w-full rounded-2xl object-contain shadow-xl" src={U(it.id, 2000)} alt={it.t} />
            <button className="absolute right-2 z-10 grid size-11 place-items-center rounded-full border border-line bg-white" aria-label="Next" onClick={() => step(1)}>→</button>
          </div>
          <p className="p-4 text-center text-[.9rem] text-mute">{it.place ? `${it.t} — ${it.place}` : it.t}</p>
        </div>
      )}
    </Ctx.Provider>
  );
}
