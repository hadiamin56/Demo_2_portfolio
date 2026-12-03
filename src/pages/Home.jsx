import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import Shorts from '../components/Shorts.jsx';
import { useLightbox } from '../components/Lightbox.jsx';
import { clients, faqs, intro, kit, packages, photos, process, services, site, skills, stats, testimonials, ticker, work } from '../data.js';
import { Img, Reveal, SectionHead, WA, WaIcon, telHref } from '../lib.jsx';

export const Wrap = ({ className = '', children }) => <div className={`mx-auto w-full max-w-[1180px] px-5 sm:px-8 ${className}`}>{children}</div>;
const Panel = ({ className = '', children, id }) => <section id={id} className={`mx-2 my-2 rounded-panel py-10 sm:mx-3 md:py-16 ${className}`}>{children}</section>;

function Ticker() {
  const items = [...ticker, ...ticker];
  return (
    <div className="overflow-hidden py-5 font-mono text-[.74rem] font-medium uppercase tracking-[.1em] text-mute" aria-hidden="true">
      <div className="marquee flex w-max gap-8">{items.map((t, i) => <span key={i} className="flex items-center gap-8">{t}<i className="not-italic text-blue">✦</i></span>)}</div>
    </div>
  );
}

function Stats() {
  return (
    <section aria-label="At a glance" className="mx-2 grid grid-cols-3 gap-3 sm:mx-3">
      {stats.map(([a, b], i) => (
        <Reveal key={b} delay={i * 70} className={`rounded-[24px] p-5 md:p-7 ${i === 0 ? 'bg-blue text-white' : 'bg-white'}`}>
          <b className="block font-medium leading-none tracking-[-.06em]" style={{ fontSize: 'clamp(1.9rem,3.8vw,3rem)' }}>{a}</b>
          <span className={`mt-3 block text-[.8rem] font-medium ${i === 0 ? 'text-white/85' : 'text-mute'}`}>{b}</span>
        </Reveal>
      ))}
    </section>
  );
}

function About() {
  return (
    <Panel className="bg-white">
      <Wrap className="grid items-center gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-16">
        <Reveal as="figure" className="relative max-w-[440px]">
          <div className="rounded-[30px] bg-white p-2 shadow-[0_1px_2px_rgb(17_17_20/.05),0_24px_40px_-26px_rgb(17_17_20/.35)]">
            <div className="ph rounded-[23px]" style={{ aspectRatio: '1402/1753' }}><img className="ok" src={`${import.meta.env.BASE_URL}${intro.photo}`} alt={intro.alt} width="1402" height="1753" loading="lazy" decoding="async" /></div>
          </div>
        </Reveal>
        <Reveal>
          <p className="eyebrow flex flex-wrap gap-x-3">{site.role} <span className="text-mute">· {site.location}</span></p>
          <h2 className="h-xl mt-4" dangerouslySetInnerHTML={{ __html: intro.line.replace(/\*(.+?)\*/g, '<em class="not-italic text-blue">$1</em>') }} />
          <p className="mt-5 max-w-[56ch] text-[.95rem] leading-relaxed text-mute">{intro.text}</p>
          <p className="mt-3 max-w-[56ch] text-mute">{intro.bio}</p>
          <ul className="mt-6 flex flex-wrap gap-2">{skills.map(s => <li key={s[0]} className="rounded-full bg-bg px-3.5 py-2 text-[.78rem] font-medium transition-colors hover:bg-tint hover:text-blue">{s[0]}</li>)}</ul>
          <div className="mt-7 flex flex-wrap gap-3"><Link className="btn" to="/about">More about me</Link><a className="btn btn-wa" href={WA} target="_blank" rel="noopener noreferrer"><WaIcon /> WhatsApp me</a></div>
        </Reveal>
      </Wrap>
    </Panel>
  );
}

function Mosaic() {
  const open = useLightbox();
  return (
    <Panel className="bg-ink text-white">
      <Wrap>
        <SectionHead title="Selected work" to="/work" label="See all photographs" tone="dark" />
        <div className="columns-2 gap-3 md:columns-3">
          {photos.map((p, k) => (
            <Reveal key={p.id} delay={(k % 3) * 80} className="mb-3 break-inside-avoid">
              <button className="group relative block w-full overflow-hidden rounded-[20px] text-left" onClick={e => open(photos, k, e.currentTarget)} aria-label={`Enlarge: ${p.t}`}>
                <span className="ph block" style={{ aspectRatio: `${p.w}/${p.h}` }}><Img id={p.id} alt={p.t} sizes="(min-width:900px) 33vw, 50vw" className="group-hover:scale-105" /></span>
                <span className="absolute inset-x-0 bottom-0 flex flex-col bg-gradient-to-t from-black/75 to-transparent px-4 pb-3 pt-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 max-md:opacity-100">
                  <b className="text-[.95rem] font-medium">{p.t}</b><span className="font-mono text-[.66rem] text-white/70">{p.cat} · {p.place}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </Wrap>
    </Panel>
  );
}

function Services() {
  const [on, setOn] = useState(0);
  return (
    <section className="py-8 md:py-12">
      <Wrap>
        <SectionHead title="What I do" to="/about" label="Full details" />
        <div className="flex h-[580px] flex-col gap-2 md:h-[500px] md:flex-row md:gap-3">
          {services.map((s, i) => {
            const open = on === i;
            const fy = photos.find(p => p.id === s.img)?.fy ?? 50;
            return (
              <article key={s.t}
                className={`relative min-h-0 min-w-0 cursor-pointer overflow-hidden rounded-[26px] bg-ink text-white transition-[flex-grow] duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${open ? 'grow-[3.6]' : 'grow'} basis-0`}
                onMouseEnter={() => matchMedia('(hover:hover)').matches && setOn(i)}>
                <div role="button" tabIndex={0} aria-expanded={open} aria-label={s.t} className="absolute inset-0 z-10 outline-offset-[-3px] focus-visible:outline-2 focus-visible:outline-white"
                  onClick={() => setOn(i)} onFocus={() => setOn(i)} onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setOn(i))} />
                <div className={`ph absolute inset-0 animate-none! transition-[transform,filter] duration-700 ${open ? 'scale-100 saturate-100' : 'scale-110 saturate-50'}`}>
                  <Img id={s.img} alt={s.alt} sizes="(min-width:900px) 60vw, 100vw" style={{ objectPosition: `50% ${fy}%` }} />
                </div>
                <div className={`absolute inset-0 transition-opacity duration-700 ${open ? 'bg-gradient-to-t from-[#0a0a0e]/90 via-[#0a0a0e]/30 to-transparent' : 'bg-[#0a0a0e]/55'}`} />
                {/* collapsed label */}
                <div className={`pointer-events-none absolute inset-0 flex items-center gap-3 px-5 transition-opacity duration-300 md:flex-col md:justify-between md:px-0 md:py-6 ${open ? 'opacity-0' : 'opacity-100 delay-300'}`}>
                  <span className="font-mono text-[.7rem] tracking-[.1em]">0{i + 1}</span>
                  <b className="text-[1.05rem] font-medium tracking-[-.02em] md:[writing-mode:vertical-rl] md:rotate-180 md:text-[1.25rem]">{s.t}</b>
                  <i className="not-italic text-[1.1rem] max-md:ml-auto md:hidden">+</i>
                  <i className="hidden size-8 place-items-center rounded-full bg-white/20 not-italic backdrop-blur-md md:grid">+</i>
                </div>
                {/* expanded content */}
                <div className={`absolute inset-x-0 bottom-0 z-20 p-5 transition-all duration-500 md:p-8 ${open ? 'translate-y-0 opacity-100 delay-300' : 'pointer-events-none translate-y-4 opacity-0'}`}>
                  <span className="mb-3 inline-block rounded-full bg-white/20 px-3 py-1.5 font-mono text-[.7rem] backdrop-blur-md">0{i + 1} / 0{services.length}</span>
                  <h3 className="text-[clamp(1.5rem,2.4vw,2.2rem)] font-medium leading-[1.05] tracking-[-.035em]">{s.t}</h3>
                  <p className="mb-3 mt-2 max-w-[44ch] text-[.92rem] text-white/80">{s.d}</p>
                  <ul className="mb-4 flex flex-wrap gap-1.5">{s.pts.map(x => <li key={x} className="rounded-full bg-white/15 px-2.5 py-1 text-[.7rem] font-medium backdrop-blur-md">{x}</li>)}</ul>
                  <Link to="/contact" className="pill-link relative z-30 bg-white! text-ink!">Book this</Link>
                </div>
              </article>
            );
          })}
        </div>
      </Wrap>
    </section>
  );
}

function Process() {
  return (
    <Panel className="bg-white">
      <Wrap>
        <SectionHead title="How we work together" />
        <ol className="hscroll hs-sm grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {process.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 80} className="rounded-[24px] bg-bg p-5 md:p-7">
              <span className="mb-5 grid size-11 place-items-center rounded-full bg-blue font-mono text-[.85rem] font-medium text-white">0{i + 1}</span>
              <h3 className="text-[1.3rem] font-medium tracking-[-.035em]">{t}</h3>
              <p className="mt-2 text-[.92rem] text-mute">{d}</p>
            </Reveal>
          ))}
        </ol>
      </Wrap>
    </Panel>
  );
}

function Projects() {
  return (
    <section className="py-8 md:py-12">
      <Wrap>
        <SectionHead title="Client projects" to="/clients" label="All client work" />
        <div className="hscroll grid gap-x-3 gap-y-10 md:grid-cols-2">
          {work.map((w, i) => (
            <Reveal key={w.slug} delay={(i % 2) * 90}>
              <Link to={`/client/${w.slug}`} className="group block">
                <span className="ph relative block rounded-[28px]" style={{ aspectRatio: '16/10' }}>
                  <Img id={w.cover} alt={w.alt} sizes="(min-width:760px) 45vw, 100vw" className="group-hover:scale-105" />
                  <span className="absolute bottom-4 left-4 flex items-baseline gap-2.5 rounded-2xl bg-white/85 px-4 py-2.5 backdrop-blur-xl"><b className="text-[1.4rem] font-medium tracking-[-.03em]">{w.stat[0]}</b><span className="text-[.72rem] font-medium text-mute">{w.stat[1]}</span></span>
                </span>
                <span className="mt-4 flex flex-wrap gap-1.5 text-[.72rem] font-medium text-mute">
                  {[w.type, w.year, w.place].map((t, k) => <i key={t} className={`rounded-full px-3 py-1 not-italic ${k === 0 ? 'bg-tint text-blue' : 'bg-white'}`}>{t}</i>)}
                </span>
                <h3 className="mt-3 text-[clamp(1.35rem,1.9vw,1.8rem)] font-medium leading-[1.05] tracking-[-.035em]">{w.title}</h3>
                <p className="text-mute">{w.client}</p>
                <span className="mt-2 inline-block text-[.84rem] font-medium text-blue transition-transform group-hover:translate-x-1">View project ↗</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

function SkillsKit() {
  return (
    <Panel className="bg-white">
      <Wrap className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHead title="Skills" />
          <ul>{skills.map(([t, d], i) => (
            <Reveal as="li" key={t} className="flex gap-4 border-t border-line py-4 first:border-t-0 first:pt-0">
              <span className="font-mono text-[.72rem] text-blue">{String(i + 1).padStart(2, '0')}</span>
              <div><b className="text-[1.02rem] font-medium tracking-[-.02em]">{t}</b><p className="mt-1 text-[.86rem] text-mute">{d}</p></div>
            </Reveal>))}</ul>
        </div>
        <div>
          <SectionHead title="In the bag" />
          <ul className="grid gap-2 sm:grid-cols-2">{kit.map(([t, d]) => (
            <Reveal as="li" key={t} className="rounded-[18px] bg-bg px-4 py-4"><span className="block font-mono text-[.68rem] uppercase tracking-wider text-blue">{t}</span><b className="mt-1 block text-[1rem] font-medium tracking-[-.01em]">{d}</b></Reveal>))}</ul>
          <Reveal className="mt-6 rounded-[24px] bg-bg p-2">
            <div className="ph rounded-[18px]" style={{ aspectRatio: '4/3' }}><Img id={photos[2].id} alt={photos[2].t} sizes="(min-width:900px) 36vw, 90vw" style={{ objectPosition: `50% ${photos[2].fy}%` }} /></div>
          </Reveal>
        </div>
      </Wrap>
    </Panel>
  );
}

function Trusted() {
  const items = [...clients, ...clients];
  return (
    <section className="py-8 md:py-12">
      <Wrap>
        <SectionHead title="Trusted by" to="/clients" label="Client work" />
        <div className="overflow-hidden rounded-full bg-white py-5" aria-label="Clients">
          <div className="marquee flex w-max gap-10 font-medium tracking-[-.04em]" style={{ fontSize: 'clamp(1.1rem,1.9vw,1.5rem)' }}>{items.map((c, i) => <span key={i} className="flex items-center gap-10">{c}<i className="not-italic text-blue">✦</i></span>)}</div>
        </div>
        <div className="hscroll mt-3 grid gap-3 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal as="figure" key={t.a} delay={i * 90} className={`rounded-[28px] p-6 md:p-9 ${i === 1 ? 'bg-ink text-white' : 'bg-white'}`}>
              <span className="text-5xl leading-none text-blue" aria-hidden="true">“</span>
              <blockquote className="mt-1 text-[clamp(1.05rem,1.5vw,1.3rem)] font-medium leading-snug tracking-[-.025em]">{t.q}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 text-[.85rem]"><i className={`grid size-9 place-items-center rounded-full font-medium not-italic text-white ${i === 1 ? 'bg-blue' : 'bg-ink'}`} aria-hidden="true">{t.a[0]}</i><span>{t.a}<br /><small className={i === 1 ? 'text-white/60' : 'text-mute'}>sample testimonial</small></span></figcaption>
            </Reveal>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

function Packages() {
  return (
    <Panel className="bg-white">
      <Wrap>
        <SectionHead title="Packages" to="/contact" label="Ask for a quote" />
        <div className="hscroll grid gap-3 md:grid-cols-3">
          {packages.map((k, i) => (
            <Reveal as="article" key={k.n} delay={i * 80} className={`relative flex flex-col rounded-[26px] p-6 md:p-8 ${k.hot ? 'bg-ink text-white' : 'bg-bg'}`}>
              {k.hot && <em className="absolute right-5 top-5 rounded-full bg-blue px-3 py-1 font-mono text-[.64rem] not-italic text-white">Most booked</em>}
              <h3 className="text-[1.4rem] font-medium tracking-[-.035em]">{k.n}</h3>
              <p className={`mt-1 text-[1.2rem] font-medium tracking-[-.03em] ${k.hot ? 'text-blue2' : 'text-blue'}`}>{k.p}</p>
              <p className={`mt-1 ${k.hot ? 'text-white/70' : 'text-mute'}`}>{k.d}</p>
              <ul className="my-5 flex-1">{k.pts.map(x => <li key={x} className={`flex gap-2 border-t py-2.5 text-[.9rem] ${k.hot ? 'border-white/15' : 'border-line'}`}><span className="text-blue">✓</span>{x}</li>)}</ul>
              <Link className={`btn ${k.hot ? 'border-white! bg-white! text-ink! hover:border-blue! hover:bg-blue! hover:text-white!' : 'btn-ghost'}`} to="/contact">Enquire</Link>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-[.78rem] text-mute">Sample pricing for demonstration. Every project is quoted individually.</p>
      </Wrap>
    </Panel>
  );
}

function Instagram() {
  return (
    <section className="py-8 md:py-12">
      <Wrap><SectionHead title="On Instagram" to={site.social[0][1]} label={site.handle} /></Wrap>
      <div className="mx-2 grid grid-cols-3 gap-2.5 sm:mx-3 md:grid-cols-6">
        {[0, 5, 1, 6, 2, 8].map(n => (
          <a key={n} href={site.social[0][1]} target="_blank" rel="noopener noreferrer" aria-label={`${photos[n].t} on Instagram`} className="group relative block overflow-hidden rounded-[20px]">
            <span className="ph block aspect-square"><Img id={photos[n].id} alt={photos[n].t} sizes="(min-width:900px) 17vw, 34vw" className="group-hover:scale-105" style={{ objectPosition: `50% ${photos[n].fy}%` }} /></span>
            <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-blue/60 text-xl text-white opacity-0 transition-opacity group-hover:opacity-100">♡ ↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  return (
    <Panel className="bg-white">
      <Wrap className="grid gap-8 md:grid-cols-[.8fr_1.2fr] md:gap-16">
        <div><SectionHead title="Questions" /><p className="-mt-4 max-w-[34ch] text-mute">Can’t find your answer? Write or send a WhatsApp, I reply within two working days.</p></div>
        <div>{faqs.map(([q, a], i) => (
          <Reveal as="details" key={q} className="group mb-2 rounded-[20px] bg-bg px-5 open:bg-bg" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[1rem] font-medium tracking-[-.02em] [&::-webkit-details-marker]:hidden">{q}<span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-lg transition-all group-open:rotate-45 group-open:bg-blue group-open:text-white">+</span></summary>
            <p className="pb-5 text-[.94rem] text-mute">{a}</p>
          </Reveal>))}</div>
      </Wrap>
    </Panel>
  );
}

function Cta() {
  return (
    <section className="mx-2 my-2 overflow-hidden rounded-panel bg-ink py-14 text-white sm:mx-3 md:py-20" style={{ backgroundImage: 'radial-gradient(60% 100% at 85% 0%, rgb(43 80 255 / .55), transparent 70%)' }}>
      <Wrap>
        <p className="font-mono text-[.72rem] uppercase tracking-[.14em] text-blue2">{site.hours}</p>
        <h2 className="mt-3 max-w-[13ch] font-medium leading-[.95] tracking-[-.05em]" style={{ fontSize: 'clamp(2.1rem,5vw,4.2rem)' }}>Have a place you want <em className="not-italic text-blue2">seen?</em></h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link className="btn border-white! bg-white! text-ink! hover:border-blue! hover:bg-blue! hover:text-white!" to="/contact">Get in touch</Link>
          <a className="btn border-white/30! bg-white/10! hover:border-wa! hover:bg-wa!" href={WA} target="_blank" rel="noopener noreferrer"><WaIcon /> WhatsApp</a>
        </div>
        <ul className="mt-10 grid gap-4 border-t border-white/15 pt-6 text-[.95rem] sm:grid-cols-3">
          <li><span className="mb-1 block font-mono text-[.66rem] uppercase tracking-wider text-blue2">Email</span><a className="hover:text-blue2" href={`mailto:${site.email}`}>{site.email}</a></li>
          <li><span className="mb-1 block font-mono text-[.66rem] uppercase tracking-wider text-blue2">Phone</span><a className="hover:text-blue2" href={telHref}>{site.phone}</a></li>
          <li><span className="mb-1 block font-mono text-[.66rem] uppercase tracking-wider text-blue2">Based in</span>{site.location}</li>
        </ul>
      </Wrap>
    </section>
  );
}

export default function Home() {
  useEffect(() => { document.title = `${site.name} — ${site.role}`; }, []);
  return (
    <>
      <Hero /><Ticker /><Stats /><About /><Mosaic /><Services /><Process /><Projects />
      <Shorts /><SkillsKit /><Trusted /><Packages /><Instagram /><Faq /><Cta />
    </>
  );
}
