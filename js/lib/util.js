export const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const profileId = () => window.__PROFILE__ || 'architect';
const W = [480, 800, 1200, 1800, 2400];
export const imgUrl = (id, w = 1200, extra = '') => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=72&w=${w}${extra}`;
/** Responsive <img>. ratio (e.g. '4/5') is applied via aspect-ratio on the wrapper in CSS. */
export function img(id, alt = '', { sizes = '100vw', eager = false, cls = '', w = 1200 } = {}) {
  const srcset = W.map(x => `${imgUrl(id, x)} ${x}w`).join(', ');
  return `<img class="${cls}" src="${imgUrl(id, w)}" srcset="${srcset}" sizes="${sizes}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" onload="this.classList.add('is-loaded')">`;
}
export const link = (path, hash = '') => {
  const [p, q] = path.split('?');
  const params = new URLSearchParams(q || '');
  params.set('profile', profileId());
  return `${p}?${params.toString()}${hash}`;
};
export const projectUrl = p => link(`project.html?p=${encodeURIComponent(p.slug)}`);
export const homeUrl = hash => link('index.html', hash);
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const arrow = '<svg class="arr" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
export const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
