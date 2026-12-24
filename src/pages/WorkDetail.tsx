import { ArrowLeft, ArrowRight, Github, Lock, RotateCw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Figure } from '../components/Art';
import Footer from '../components/Footer';
import { works, type Work } from '../content';

const TABS = ['Overview', 'Challenge', 'What I did', 'Outcome'] as const;

export default function WorkDetail({ work }: { work: Work }) {
  const win = useRef<HTMLElement>(null);
  const parts = useRef<(HTMLElement | null)[]>([]);
  const [tab, setTab] = useState(0);

  // The browser bar sticks below the menu. Clip the window there, so the page scrolls away underneath it.
  useEffect(() => {
    const scroller = win.current?.closest('.page');
    if (!scroller) return;
    const onScroll = () => {
      const el = win.current;
      if (!el) return;
      const stick = parseFloat(getComputedStyle(el).getPropertyValue('--stick'));
      const line = scroller.getBoundingClientRect().top + stick;
      const cut = Math.max(0, line - el.getBoundingClientRect().top);
      el.style.clipPath = cut ? `inset(${cut}px 0 0 0 round 14px)` : '';
      let current = 0;
      parts.current.forEach((p, i) => {
        if (p && p.getBoundingClientRect().top < window.innerHeight * 0.45) current = i;
      });
      setTab(current);
    };
    onScroll();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const at = works.indexOf(work);
  const next = works[(at + 1) % works.length];
  const prev = works[(at + works.length - 1) % works.length];
  const body = [work.overview, work.challenge, work.did, work.outcome];
  const [first, second] = work.visuals;

  return (
    <main className="detail">
      <h1>{work.full}</h1>
      {work.code && <a className="chip dark" href={work.code}><Github size={16} aria-hidden="true" /> See the code</a>}

      <article className="win" ref={win}>
        <div className="bar">
          <div className="tabs">
            <span className="lights" aria-hidden="true"><i /><i /><i /></span>
            {TABS.map((t, i) => (
              <button key={t} type="button" aria-current={tab === i ? 'true' : undefined} onClick={() => parts.current[i]?.scrollIntoView({ behavior: 'smooth' })}>
                {t}
              </button>
            ))}
          </div>
          <div className="address">
            <a href={`#work-${prev.id}`} aria-label={`Previous project, ${prev.full}`}><ArrowLeft size={17} /></a>
            <a href={`#work-${next.id}`} aria-label={`Next project, ${next.full}`}><ArrowRight size={17} /></a>
            <button type="button" aria-label="Back to the top" onClick={() => win.current?.closest('.page')?.scrollTo({ top: 0, behavior: 'smooth' })}><RotateCw size={15} /></button>
            <span><Lock size={12} aria-hidden="true" /> {work.full}: {TABS[tab]}</span>
          </div>
        </div>
        <div className="sheet">
          {body.map((s, i) => (
            <section key={TABS[i]} ref={(el) => { parts.current[i] = el; }} className={i ? 'split' : 'lead'}>
              <div>
                <small>{TABS[i]}</small>
                <h2>{s.title}</h2>
              </div>
              <p>{s.text}</p>
              {i === 0 && (
                <dl>{work.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              )}
              {i === 0 && first && <Figure visual={first} color={work.color} />}
              {i === 2 && second && <Figure visual={second} color={work.color} />}
            </section>
          ))}
          <a className="next" href={`#work-${next.id}`}>
            <span>Next project</span>
            <b>{next.full} <ArrowRight size={26} aria-hidden="true" /></b>
          </a>
        </div>
      </article>
      <Footer />
    </main>
  );
}
