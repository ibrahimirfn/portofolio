import { Printer } from 'lucide-react';
import Footer from '../components/Footer';
import { awards, education, jobs, languages, me, skills, works } from '../content';

export default function Resume() {
  return (
    <main className="resume">
      <button type="button" className="chip dark" onClick={() => window.print()}><Printer size={16} aria-hidden="true" /> Print or save as PDF</button>
      <article className="a4">
        <header>
          <h1>{me.name}</h1>
          <p>{me.place}. <a href={`mailto:${me.email}`}>{me.email}</a>. <a href={me.linkedin}>LinkedIn</a>. <a href={me.github}>GitHub</a></p>
        </header>
        <p>{me.about} I’m looking for an AI or data engineering role.</p>
        <h2>Experience</h2>
        {jobs.map((j) => (
          <section key={j.role + j.at}>
            <h3>{j.role}, {j.at} <span>{j.when}</span></h3>
            <ul>{j.did.map((d) => <li key={d}>{d}</li>)}</ul>
          </section>
        ))}
        <h2>Projects</h2>
        <ul>{works.map((w) => <li key={w.id}>{w.code ? <a href={w.code}>{w.full}</a> : w.full}, {w.kind.toLowerCase()}</li>)}</ul>
        <h2>Education</h2>
        {education.map((e) => <h3 key={e.what}>{e.what}, {e.where} <span>{e.when}</span></h3>)}
        <h2>Certifications and awards</h2>
        <ul>{awards.map((a) => <li key={a}>{a}</li>)}</ul>
        <h2>Skills and languages</h2>
        <p>{skills.map((s) => s.name).join(', ')}.</p>
        <p>{languages}.</p>
      </article>
      <Footer />
    </main>
  );
}
