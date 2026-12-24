import { ArrowDown, FileText } from 'lucide-react';
import { useRef, useState } from 'react';
import photo from '../assets/ibrahim.webp';
import Avatar from '../components/Avatar';
import Footer from '../components/Footer';
import { jobs, me, skills } from '../content';

export default function About() {
  const experience = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);

  return (
    <main className="about">
      <section className="hello">
        <img className="portrait" src={photo} width="460" height="460" alt="Ibrahim Irfanul Haq, in a white shirt" />
        <h1>{me.about}</h1>
        <button type="button" className="chip dark" onClick={() => experience.current?.scrollIntoView({ behavior: 'smooth' })}>
          Scroll <ArrowDown size={15} aria-hidden="true" />
        </button>
      </section>

      <section className="exp" ref={experience}>
        <h2>My experience</h2>
        <div className="exp-grid">
          <div className="exp-face"><Avatar size="clamp(150px, 15vw, 200px)" happy={active !== null} /></div>
          <ol>
            {jobs.map((j, i) => (
              <li key={j.role + j.at} className="reveal" onPointerEnter={() => setActive(i)} onPointerLeave={() => setActive(null)}>
                <h3>{j.role}</h3>
                <p className="at">{j.at}, {j.when}</p>
                {j.did.map((d) => <p key={d}>{d}</p>)}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="skills">
        <h2>My skills</h2>
        <ul className="dock">
          {skills.map((s) => (
            <li key={s.name} style={{ background: s.bg, color: s.fg }}>
              <b aria-hidden="true">{s.short}</b>
              <span>{s.name}</span>
            </li>
          ))}
        </ul>
        <p className="skill-names">{skills.map((s) => s.name).join(', ')}</p>
        <a className="paper" href="#resume">
          <span><FileText size={30} strokeWidth={1.6} aria-hidden="true" /></span>
          View my résumé
        </a>
      </section>
      <Footer />
    </main>
  );
}
