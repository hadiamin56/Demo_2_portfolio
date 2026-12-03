import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { site } from './data.js';

const BASE = import.meta.env.BASE_URL;
const isLocal = id => id.startsWith('local:');
const LW = [600, 1000, 1400];
const localUrl = (id, w) => `${BASE}img/${id.slice(6)}-${LW.find(x => x >= w) || 1400}.webp`;
export const U = (id, w) => isLocal(id) ? localUrl(id, w) : import.meta.env.VITE_LOCAL_IMG ? `${BASE}img/${id}.jpg` : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=72&w=${w}`;
export const WA = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappHello)}`;
export const telHref = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
export const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];

/** Lazy, responsive Unsplash image that fades in once loaded. Fill its parent (.ph). */
export function Img({ id, alt = '', sizes = '100vw', eager = false, className = '', style }) {
  const [ok, setOk] = useState(false);
  const ref = useRef(null);
  useEffect(() => { if (ref.current?.complete && ref.current.naturalWidth) setOk(true); }, []);
  return (
    <img
      ref={ref}
      className={`${ok ? 'ok ' : ''}${className}`}
      src={U(id, 1000)}
      srcSet={(isLocal(id) ? LW : [480, 800, 1200, 1800]).map(w => `${U(id, w)} ${w}w`).join(', ')}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      style={style}
      onLoad={() => setOk(true)}
    />
  );
}

/** Fades children in when they scroll into view. */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { el.classList.add('in'); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } }, { rootMargin: '0px 0px -6% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined} {...rest}>{children}</Tag>;
}

export const WaIcon = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="currentColor"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.38A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.15 15.07l-.3-.18-3.1.82.83-3.02-.2-.31A8.1 8.1 0 0 1 12.04 3.8Zm-3.2 4.2c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5s1.07 2.9 1.22 3.1c.15.2 2.1 3.2 5.1 4.5 2.5 1.08 3 .87 3.54.82.54-.05 1.74-.71 1.98-1.4.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35-.3-.15-1.74-.86-2.01-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.57-.49-.5-.67-.5Z" /></svg>
);

export function SectionHead({ title, to, label, tone = 'light' }) {
  const cls = `pill-link ${tone === 'dark' ? 'border-white/20! bg-white/10! text-white! hover:bg-white! hover:text-ink!' : ''}`;
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
      <h2 className="h-lg">{title}</h2>
      {to && (to.startsWith('http')
        ? <a className={cls} href={to} target="_blank" rel="noopener noreferrer">{label} →</a>
        : <Link className={cls} to={to}>{label} →</Link>)}
    </div>
  );
}
