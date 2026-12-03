import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { site } from '../data.js';
import { WA, WaIcon, telHref } from '../lib.jsx';
import { LightboxProvider } from './Lightbox.jsx';

const NAV = [['Home', '/'], ['Work', '/work'], ['Videos', '/videos'], ['About', '/about'], ['Clients', '/clients'], ['Contact', '/contact']];

const ico = {
  '/': 'M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  '/work': 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm2 11h12l-3.5-5-3 4-2-2.5z',
  '/videos': 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm4.5 4.5v7l6-3.5z',
  '/about': 'M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-4.4 0-8 2.2-8 5v2h16v-2c0-2.8-3.6-5-8-5Z',
  '/contact': 'M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H8l-5 4V5a1 1 0 0 1 1-1Z',
};
const BOTTOM = [['Home', '/'], ['Work', '/work'], ['Videos', '/videos'], ['About', '/about'], ['Contact', '/contact']];

function BottomNav() {
  return (
    <nav aria-label="App navigation" className="bn fixed inset-x-0 bottom-0 z-50 border-t border-ink/10 bg-white/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {BOTTOM.map(([n, to]) => (
          <li key={to}>
            <NavLink to={to} end={to === '/'} className={({ isActive }) => `flex flex-col items-center gap-0.5 pb-2 pt-2 text-[.68rem] font-medium transition-colors ${isActive ? 'text-blue' : 'text-mute'}`}>
              {({ isActive }) => (
                <>
                  <span className={`grid h-7 w-14 place-items-center rounded-full transition-colors duration-300 ${isActive ? 'bg-tint' : ''}`}>
                    <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true"><path d={ico[to]} /></svg>
                  </span>
                  {n}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Header({ install }) {
  const link = ({ isActive }) => `rounded-full px-3.5 py-2 text-[.82rem] font-medium transition-colors ${isActive ? 'bg-ink text-white' : 'text-mute hover:text-ink'}`;
  return (
    <header className="sticky top-0 z-50 px-2 pt-[max(.75rem,env(safe-area-inset-top))] sm:px-3 max-md:bg-bg/85 max-md:px-0 max-md:pb-2 max-md:pt-[env(safe-area-inset-top)] max-md:backdrop-blur-xl">
      <div className="mx-auto flex h-[52px] max-w-[1180px] items-center justify-between pl-4 pr-2 md:h-[60px] md:rounded-full md:border md:border-ink/10 md:bg-white/75 md:pl-6 md:shadow-[0_14px_34px_-20px_rgb(17_17_20/.4)] md:backdrop-blur-xl md:backdrop-saturate-150">
        <Link to="/" className="inline-flex items-center gap-2 text-[1.05rem] font-semibold tracking-[-.03em]"><i className="size-2 rounded-full bg-blue" />{site.name}</Link>
        <nav aria-label="Primary" className="hidden gap-0.5 rounded-full bg-bg p-1 md:flex">
          {NAV.map(([n, to]) => <NavLink key={to} to={to} end={to === '/'} className={link}>{n}</NavLink>)}
        </nav>
        <div className="flex items-center gap-1.5">
          {install && <button onClick={install} className="rounded-full border border-blue/30 bg-tint px-3 py-1.5 text-[.74rem] font-semibold text-blue active:scale-95">Install app</button>}
          <a className="btn btn-wa hidden !min-h-11 !px-5 md:inline-flex" href={WA} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a className="grid size-10 place-items-center rounded-full bg-wa text-white active:scale-90 md:hidden" href={WA} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><WaIcon size={20} /></a>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const h = 'mb-3 font-mono text-[.7rem] font-medium uppercase tracking-[.12em] text-blue2';
  const a = 'text-white/80 transition-colors hover:text-white';
  return (
    <footer className="mx-2 my-2 rounded-panel bg-ink px-5 pb-12 pt-10 text-white md:pb-24 md:pt-16 sm:mx-3 sm:px-8 md:pt-16">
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
        <p aria-hidden="true" className="mt-10 hidden border-t border-white/15 pt-6 font-semibold leading-none md:block tracking-[-.07em] text-white" style={{ fontSize: 'clamp(2.2rem,9vw,7rem)' }}>{site.name}</p>
        <p className="mt-6 text-[.75rem] text-white/50">Demo website. Names, clients and testimonials are fictional placeholders. Some sample sections use Unsplash photography.</p>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  const [prompt, setPrompt] = useState(null);
  useEffect(() => { if (!location.hash) scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    const on = e => { e.preventDefault(); setPrompt(e); };
    addEventListener('beforeinstallprompt', on);
    addEventListener('appinstalled', () => setPrompt(null));
    return () => removeEventListener('beforeinstallprompt', on);
  }, []);
  const install = prompt && (async () => { prompt.prompt(); await prompt.userChoice.catch(() => {}); setPrompt(null); });
  return (
    <LightboxProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Header install={install} />
      <main id="main"><div key={pathname} className="page-in"><Outlet /></div></main>
      <Footer />
      <BottomNav />
      <a href={WA} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-4 right-4 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-wa px-5 text-[.85rem] font-semibold text-white shadow-[0_14px_30px_-10px_rgb(20_160_88/.7)] transition-transform hover:-translate-y-0.5 max-md:hidden">
        <WaIcon size={20} /><span>WhatsApp</span>
      </a>
    </LightboxProvider>
  );
}
