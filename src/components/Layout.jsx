import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { site } from '../data.js';
import { WA, WaIcon, telHref } from '../lib.jsx';
import { LightboxProvider } from './Lightbox.jsx';

const NAV = [['Home', '/'], ['Work', '/work'], ['Videos', '/videos'], ['About', '/about'], ['Clients', '/clients'], ['Contact', '/contact']];

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.classList.toggle('lock', open);
    const esc = e => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc); return () => removeEventListener('keydown', esc);
  }, [open]);
  const link = ({ isActive }) => `rounded-full px-3.5 py-2 text-[.82rem] font-medium transition-colors ${isActive ? 'bg-ink text-white' : 'text-mute hover:text-ink'}`;
  return (
    <>
      <header className="sticky top-0 z-50 px-2 pt-3 sm:px-3">
        <div className="mx-auto flex h-[54px] max-w-[1180px] items-center justify-between rounded-full border border-ink/10 bg-white/75 pl-5 pr-2 shadow-[0_14px_34px_-20px_rgb(17_17_20/.4)] backdrop-blur-xl backdrop-saturate-150 md:h-[60px] md:pl-6">
          <Link to="/" className="inline-flex items-center gap-2 text-[1.05rem] font-semibold tracking-[-.03em]"><i className="size-2 rounded-full bg-blue" />{site.name}</Link>
          <nav aria-label="Primary" className="hidden gap-0.5 rounded-full bg-bg p-1 md:flex">
            {NAV.map(([n, to]) => <NavLink key={to} to={to} end={to === '/'} className={link}>{n}</NavLink>)}
          </nav>
          <div className="flex items-center gap-1">
            <a className="btn btn-wa hidden min-h-11! px-5! sm:inline-flex" href={WA} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <button className="grid size-11 place-items-center md:hidden" aria-expanded={open} aria-controls="sheet" onClick={() => setOpen(o => o)}>!
              <span className="sr-only">Menu</span>
              <span className="relative block h-3 w-6"><i className={`absolute left-0 h-0.5 w-full rounded bg-ink transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} /><i className={`absolute left-0 h-0.5 w-full rounded bg-ink transition-all ${open ? 'top-1.5 -rotate-45' : 'top-2.5'}`} /></span>
            </button>
          </div>
        </div>
      </header>
      <div id="sheet" className={`fixed inset-0 z-40 flex flex-col gap-1 bg-bg px-6 pt-28 transition-all duration-300 md:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}>
        {NAV.map(([n, to]) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `py-1 text-[2.1rem] font-medium tracking-[-.04em] ${isActive ? 'text-blue' : ''}`}>{n}</NavLink>)}
        <a className="btn btn-wa mt-6 self-start" href={WA} target="_blank" rel="noopener noreferrer"><WaIcon /> Chat on WhatsApp</a>
      </div>
    </>
  );
}

function Footer() {
  const h = 'mb-3 font-mono text-[.7rem] font-medium uppercase tracking-[.12em] text-blue2';
  const a = 'text-white/80 transition-colors hover:text-white';
  return (
    <footer className="mx-2 my-2 rounded-panel bg-ink px-5 pb-24 pt-12 text-white sm:mx-3 sm:px-8 md:pt-16">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1.4fr]">
          <div><h2 className={h}>{site.name}</h2><p className="text-white/70">{site.role}<br />{site.location}</p></div>
          <div><h2 className={h}>Pages</h2><ul className="space-y-1.5">{NAV.map(([n, to]) => <li key={to}><Link className={a} to={to}>{n}</Link></li>)}</ul></div>
          <div>
            <h2 className={h}>Contact</h2>
            <ul className="space-y-1.5">
              <li><a className={a} href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a className={a} href={telHref}>{site.phone}</a></li>
              {site.social.map(([n, u]) => <li key={n}><a className={a} href={u} target="_blank" rel="noopener noreferrer">{n}</a></li>)}
            </ul>
          </div>
        </div>
        <p aria-hidden="true" className="mt-10 border-t border-white/15 pt-6 font-semibold leading-none tracking-[-.07em] text-white" style={{ fontSize: 'clamp(2.6rem,11vw,9rem)' }}>{site.name}</p>
        <p className="mt-6 text-[.75rem] text-white/50">Demo website. Names, clients and testimonials are fictional placeholders. Photography via Unsplash.</p>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { if (!location.hash) scrollTo(0, 0); }, [pathname]);
  return (
    <LightboxProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
      <a href={WA} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-4 right-4 z-40 inline-flex h-13 items-center gap-2 rounded-full bg-wa px-5 text-[.85rem] font-semibold text-white shadow-[0_14px_30px_-10px_rgb(20_160_88/.7)] transition-transform hover:-translate-y-0.5 max-sm:size-13 max-sm:justify-center max-sm:px-0">
        <WaIcon size={22} /><span className="max-sm:sr-only">WhatsApp</span>
      </a>
    </LightboxProvider>
  );
}
