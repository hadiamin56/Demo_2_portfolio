import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Wrap } from './Home.jsx';
import { useLightbox } from '../components/Lightbox.jsx';
import { clients, intro, photos, services, site, skills, testimonials, videos, work } from '../data.js';
import { Img, Reveal, SectionHead, WA, WaIcon, telHref } from '../lib.jsx';

export const useTitle = t => useEffect(() => { document.title = `${t} — ${site.name}`; }, [t]);
const Page = ({ title, lead, children }) => (
  <section className="mx-2 my-2 rounded-panel bg-white py-10 sm:mx-3 md:py-16">
    <Wrap>
      <h1 className="h-xl">{title}</h1>
      {lead && <p className="mb-8 mt-3 max-w-[60ch] text-[1.02rem] text-mute md:mb-10">{lead}</p>}
      {children}
    </Wrap>
  </section>
);

export function Work() {
  useTitle('Work');
  const open = useLightbox(), [f, setF] = useState('All');
  const cats = ['All', 'Landscape', 'Travel', 'Night', 'Editorial'];
  const list = photos.filter(p => f === 'All' || p.cat === f);
  const ratio = ['4/5', '3/2', '4/5', '1/1', '3/4', '3/2'];
  return (
    <Page title="Work" lead="Landscape, travel, night and editorial photography. Tap any image to view it large.">
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter photographs">
        {cats.map(c => <button key={c} aria-pressed={f === c} onClick={() => setF(c)} className={`rounded-full border px-4 py-2 text-[.84rem] font-medium transition-colors ${f === c ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink'}`}>{c}</button>)}
      </div>
      <div className="columns-1 gap-3 sm:columns-2 lg:columns-3">
        {list.map((p, i) => (
          <button key={p.id} className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-[22px] text-left" onClick={e => open(list, i, e.currentTarget)} aria-label={`Enlarge: ${p.t}`}>
            <span className="ph block" style={{ aspectRatio: ratio[photos.indexOf(p) % ratio.length] }}><Img id={p.id} alt={p.t} sizes="(min-width:980px) 33vw, (min-width:560px) 50vw, 100vw" className="group-hover:scale-105" /></span>
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-white"><b className="block text-[.95rem] font-medium">{p.t}</b><span className="font-mono text-[.66rem] text-white/70">{p.place}</span></span>
          </button>
        ))}
      </div>
    </Page>
  );
}

function Facade({ v }) {
  const [on, setOn] = useState(false);
  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-[22px] bg-ink">
      {on
        ? <iframe className="absolute inset-0 size-full border-0" src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtube)}?autoplay=1&rel=0&playsinline=1`} title={v.title} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        : <button className="group absolute inset-0" onClick={() => setOn(true)} aria-label={`Play video: ${v.title}`}>
            <img className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" src={`https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg`} alt="" loading="lazy" referrerPolicy="no-referrer" onError={e => e.currentTarget.remove()} />
            <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-blue shadow-xl transition-transform group-hover:scale-110"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span>
            <span className="absolute left-3 top-3 rounded-full bg-ink/60 px-3 py-1 font-mono text-[.66rem] text-white backdrop-blur-md">{v.kind}</span>
          </button>}
    </div>
  );
}

export function Videos() {
  useTitle('Videos');
  return (
    <Page title="Videos" lead="Short films and reels. Tap play to watch.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((v, i) => (
          <Reveal key={v.youtube} delay={(i % 3) * 70} className="mx-auto w-full max-w-[320px] rounded-[28px] bg-bg p-2">
            <Facade v={v} />
            <div className="flex items-center justify-between gap-2 px-3 py-3"><h2 className="font-medium tracking-[-.02em]">{v.title}</h2><a className="pill-link px-3! py-1.5! text-[.74rem]!" href={`https://www.youtube.com/shorts/${v.youtube}`} target="_blank" rel="noopener noreferrer">YouTube ↗</a></div>
          </Reveal>
        ))}
      </div>
      <p className="mt-8 text-[.78rem] text-mute">Videos load from YouTube (privacy-enhanced mode) only when you press play, so this page stays light and fast.</p>
    </Page>
  );
}

export function About() {
  useTitle('About');
  return (
    <>
      <Page title="About">
        <div className="grid items-start gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-16">
          <div className="max-w-[400px] rounded-[30px] bg-bg p-2"><div className="ph rounded-[23px]" style={{ aspectRatio: '4/5' }}><Img id={intro.image} alt={intro.alt} sizes="400px" /></div></div>
          <div>
            <p className="max-w-[56ch] text-[1rem] leading-relaxed">{intro.text}</p>
            <p className="mt-4 max-w-[56ch] text-mute">I grew up on a fishing island above the Arctic Circle, where winter light lasts an hour and summer light never ends. Photography began as a way to understand it. Today I travel to places that make me stand still, and make pictures meant to be printed large and lived with.</p>
            <div className="mt-8 grid grid-cols-3 gap-3">{intro.facts.map(([a, b]) => <div key={b} className="rounded-[20px] bg-bg p-4"><b className="block text-[clamp(1.8rem,3vw,2.4rem)] font-medium tracking-[-.05em]">{a}</b><span className="text-[.78rem] text-mute">{b}</span></div>)}</div>
          </div>
        </div>
      </Page>
      <section className="mx-2 my-2 sm:mx-3"><Wrap className="px-0! grid gap-3 md:grid-cols-2">
        <div className="rounded-panel bg-white p-6 md:p-9"><h2 className="h-lg mb-4">Skills</h2><ul>{skills.map(([t, d]) => <li key={t} className="border-t border-line py-3"><h3 className="font-medium tracking-[-.02em]">{t}</h3><p className="text-[.88rem] text-mute">{d}</p></li>)}</ul></div>
        <div className="rounded-panel bg-white p-6 md:p-9"><h2 className="h-lg mb-4">Type of work I do</h2><div className="space-y-4">{services.map(s => <article key={s.t}><h3 className="font-medium tracking-[-.02em]">{s.t}</h3><p className="text-[.88rem] text-mute">{s.d}</p><ul className="mt-2 flex flex-wrap gap-1.5">{s.pts.map(x => <li key={x} className="rounded-full bg-bg px-2.5 py-1 text-[.72rem] font-medium">{x}</li>)}</ul></article>)}</div></div>
      </Wrap></section>
      <section className="mx-2 my-2 rounded-panel bg-ink py-12 text-white sm:mx-3 md:py-16"><Wrap>
        <h2 className="h-xl max-w-[20ch]">Let’s talk about your shoot.</h2>
        <div className="mt-6 flex flex-wrap gap-3"><Link className="btn border-white! bg-white! text-ink! hover:border-blue! hover:bg-blue! hover:text-white!" to="/contact">Contact me</Link><a className="btn btn-wa" href={WA} target="_blank" rel="noopener noreferrer"><WaIcon /> WhatsApp</a></div>
      </Wrap></section>
    </>
  );
}

export function Clients() {
  useTitle('Clients');
  return (
    <>
      <Page title="Clients" lead="Brands, magazines and tourism boards I have worked with.">
        <ul>{clients.map(c => <li key={c} className="border-t border-line py-3 text-[clamp(1.25rem,2.4vw,1.9rem)] font-medium tracking-[-.04em]">{c}</li>)}</ul>
      </Page>
      <section className="py-8"><Wrap>
        <SectionHead title="Client work" />
        <div className="grid gap-x-3 gap-y-8 md:grid-cols-2">{work.map(w => (
          <Reveal key={w.slug}><Link to={`/client/${w.slug}`} className="group block">
            <span className="ph block rounded-[26px]" style={{ aspectRatio: '4/3' }}><Img id={w.cover} alt={w.alt} sizes="(min-width:760px) 50vw, 100vw" className="group-hover:scale-105" /></span>
            <h3 className="mt-3 text-[1.5rem] font-medium tracking-[-.03em]">{w.title}</h3><p className="text-[.9rem] text-mute">{w.client} · {w.type} · {w.year}</p>
          </Link></Reveal>))}</div>
      </Wrap></section>
      <section className="mx-2 my-2 rounded-panel bg-white py-10 sm:mx-3 md:py-16"><Wrap>
        <SectionHead title="Kind words" />
        <div className="grid gap-3 md:grid-cols-2">{testimonials.map(t => <figure key={t.a} className="rounded-[24px] bg-bg p-6"><blockquote className="text-[1.3rem] font-medium leading-snug tracking-[-.025em]">“{t.q}”</blockquote><p className="mt-4 text-[.82rem] text-mute">{t.a} · sample testimonial</p></figure>)}</div>
      </Wrap></section>
    </>
  );
}

export function Contact() {
  useTitle('Contact');
  const [status, setStatus] = useState({ t: '', ok: true });
  const [type, setType] = useState('Commissioned shoot');
  const [bad, setBad] = useState('');
  const kinds = ['Commissioned shoot', 'Editorial', 'Prints', 'Workshop', 'Something else'];
  const submit = async (e, via) => {
    e.preventDefault();
    const form = e.currentTarget.form || e.currentTarget;
    const v = Object.fromEntries(new FormData(form).entries());
    const miss = ['name', 'email', 'message'].find(k => !String(v[k] || '').trim() || (k === 'email' && !/^\S+@\S+\.\S+$/.test(v[k])));
    if (miss) { setBad(miss); form.elements[miss].focus(); return setStatus({ t: 'Please complete the highlighted field.', ok: false }); }
    setBad('');
    const text = `Hi ${site.name.split(' ')[0]}, I'm ${v.name}.\nEnquiry: ${type}\n\n${v.message}\n\nEmail: ${v.email}${v.phone ? '\nPhone: ' + v.phone : ''}`;
    if (via === 'whatsapp') { window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener'); return setStatus({ t: 'Opening WhatsApp with your message ready to send.', ok: true }); }
    if (site.formEndpoint) {
      try { const r = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...v, type }) }); if (!r.ok) throw 0; form.reset(); return setStatus({ t: 'Thank you, your message has been sent.', ok: true }); }
      catch { setStatus({ t: 'Could not send directly, opening your email app instead.', ok: false }); }
    }
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(type + ' enquiry from ' + v.name)}&body=${encodeURIComponent(text)}`;
    setStatus({ t: 'Your email app should open with the message ready to send.', ok: true });
  };
  const field = 'mt-1.5 w-full rounded-2xl border bg-bg px-4 py-3 text-[.95rem] outline-none transition-colors focus:border-blue';
  const lab = 'block font-mono text-[.68rem] font-medium uppercase tracking-wider text-blue';
  const info = [['Email', <a key="e" href={`mailto:${site.email}`}>{site.email}</a>], ['Phone', <a key="p" href={telHref}>{site.phone}</a>], ['WhatsApp', <a key="w" href={WA} target="_blank" rel="noopener noreferrer">Start a chat</a>], ['Based in', site.location], ['Hours', site.hours]];
  return (
    <Page title="Let’s talk about your project." lead="Write, call, or send a WhatsApp. I reply within two working days, usually the same day.">
      <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-16">
        <div>
          <ul>{info.map(([k, v]) => <li key={k} className="grid grid-cols-[100px_1fr] gap-3 border-t border-line py-3"><span className={lab}>{k}</span><span className="hover:[&_a]:text-blue">{v}</span></li>)}
            <li className="grid grid-cols-[100px_1fr] gap-3 border-t border-line py-3"><span className={lab}>Follow</span><span className="flex flex-wrap gap-4">{site.social.map(([n, u]) => <a key={n} className="hover:text-blue" href={u} target="_blank" rel="noopener noreferrer">{n}</a>)}</span></li></ul>
          <a className="btn btn-wa mt-5" href={WA} target="_blank" rel="noopener noreferrer"><WaIcon /> Chat on WhatsApp</a>
        </div>
        <form noValidate className="rounded-[26px] bg-bg p-5 md:p-8" onSubmit={e => submit(e, 'email')}>
          <fieldset className="mb-5"><legend className={lab}>What do you need?</legend>
            <div className="mt-2 flex flex-wrap gap-2">{kinds.map(k => <label key={k} className={`cursor-pointer rounded-full border px-4 py-2 text-[.84rem] font-medium transition-colors ${type === k ? 'border-blue bg-blue text-white' : 'border-line bg-white'}`}><input className="sr-only" type="radio" name="type" checked={type === k} onChange={() => setType(k)} />{k}</label>)}</div></fieldset>
          <div className="space-y-4">
            <label className={lab}>Your name<input name="name" autoComplete="name" required aria-invalid={bad === 'name'} className={`${field} ${bad === 'name' ? 'border-red-500' : 'border-line'} normal-case tracking-normal text-ink`} /></label>
            <label className={lab}>Email<input name="email" type="email" autoComplete="email" inputMode="email" required aria-invalid={bad === 'email'} className={`${field} ${bad === 'email' ? 'border-red-500' : 'border-line'} normal-case tracking-normal text-ink`} /></label>
            <label className={lab}>Phone / WhatsApp (optional)<input name="phone" type="tel" autoComplete="tel" inputMode="tel" className={`${field} border-line normal-case tracking-normal text-ink`} /></label>
            <label className={lab}>Tell me about the project<textarea name="message" rows={5} required aria-invalid={bad === 'message'} placeholder="Where, when, what you need…" className={`${field} ${bad === 'message' ? 'border-red-500' : 'border-line'} normal-case tracking-normal text-ink`} /></label>
          </div>
          <div className="mt-5 flex flex-wrap gap-3"><button className="btn" type="submit">Send by email</button><button className="btn btn-wa" type="button" onClick={e => submit(e, 'whatsapp')}><WaIcon /> Send on WhatsApp</button></div>
          <p role="status" aria-live="polite" className={`mt-3 min-h-5 text-[.85rem] ${status.ok ? 'text-wa' : 'text-red-600'}`}>{status.t}</p>
        </form>
      </div>
    </Page>
  );
}

export function NotFound() {
  useTitle('Not found');
  return <Page title="Page not found"><Link className="pill-link" to="/">Back home</Link></Page>;
}
