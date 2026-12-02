import { Link, useParams } from 'react-router-dom';
import { Wrap } from './Home.jsx';
import { useTitle } from './Pages.jsx';
import { useLightbox } from '../components/Lightbox.jsx';
import { site, work } from '../data.js';
import { Img, ROMAN, Reveal } from '../lib.jsx';

export default function Client() {
  const { slug } = useParams(), open = useLightbox();
  const i = work.findIndex(w => w.slug === slug), w = work[i];
  useTitle(w ? `${w.title} — ${w.client}` : 'Project not found');
  if (!w) return <section className="mx-2 my-2 rounded-panel bg-white py-16 sm:mx-3"><Wrap><h1 className="h-xl">Project not found</h1><Link className="pill-link mt-6" to="/clients">Back to client work</Link></Wrap></section>;
  const nx = work[(i + 1) % work.length], pics = w.images.map(([id, t]) => ({ id, t }));
  return (
    <>
      <section className="mx-2 my-2 rounded-panel bg-white py-10 sm:mx-3 md:py-16"><Wrap>
        <Link className="pill-link" to="/clients">← Client work</Link>
        <h1 className="h-xl mt-5">{w.title}</h1>
        <p className="mt-3 max-w-[60ch] text-[1.05rem] text-mute">{w.brief}</p>
        <dl className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">{[['Client', w.client], ['Location', w.place], ['Year', w.year], ['Type', w.type]].map(([k, v]) => <div key={k} className="rounded-[18px] bg-bg p-4"><dt className="font-mono text-[.66rem] uppercase tracking-wider text-blue">{k}</dt><dd className="mt-1 font-medium">{v}</dd></div>)}</dl>
      </Wrap></section>
      <Wrap className="space-y-4 py-4">{w.images.map(([id, c], k) => (
        <Reveal as="figure" key={id}>
          <button className="group block w-full overflow-hidden rounded-[28px]" onClick={e => open(pics, k, e.currentTarget)} aria-label={`Enlarge: ${c}`}><span className="ph block" style={{ aspectRatio: '3/2' }}><Img id={id} alt={c} eager={k === 0} sizes="(min-width:1200px) 1100px, 100vw" className="group-hover:scale-[1.03]" /></span></button>
          <figcaption className="flex justify-between px-2 pt-2.5 font-mono text-[.7rem] text-mute"><span className="text-blue">Plate {ROMAN[k]}</span><span>{c}</span></figcaption>
        </Reveal>))}</Wrap>
      <section className="mx-2 my-2 rounded-panel bg-white py-10 sm:mx-3 md:py-16"><Wrap className="grid gap-8 md:grid-cols-[.8fr_1.2fr]">
        <h2 className="h-lg">What I delivered</h2>
        <div><ul>{w.did.map(d => <li key={d} className="border-t border-line py-2.5">{d}</li>)}</ul><p className="mt-6 text-[1.05rem] text-mute"><b className="font-medium text-ink">Result.</b> {w.result}</p></div>
      </Wrap></section>
      <Wrap className="py-4"><Link to={`/client/${nx.slug}`} className="flex items-center justify-between rounded-panel bg-ink px-6 py-8 text-white transition-colors hover:bg-blue md:px-10 md:py-10"><span className="text-[clamp(1.4rem,2.6vw,2.2rem)] font-medium tracking-[-.035em]">Next: {nx.title}</span><span aria-hidden="true" className="text-3xl">→</span></Link></Wrap>
    </>
  );
}
