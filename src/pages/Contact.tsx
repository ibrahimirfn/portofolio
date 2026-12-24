import { ArrowUp, Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import photo from '../assets/ibrahim.webp';
import Footer from '../components/Footer';
import { me } from '../content';

type Line = { mine: boolean; text: string };

export default function Contact() {
  const [draft, setDraft] = useState('');
  const [copied, setCopied] = useState(false);
  const [lines, setLines] = useState<Line[]>([
    { mine: false, text: 'Halo! Thanks for stopping by.' },
    { mine: false, text: 'Write your message here and I’ll put it in an email for you to send.' },
  ]);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: 'smooth' });
  }, [lines]);

  const send = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setLines((l) => [...l, { mine: true, text }, { mine: false, text: `Your email app should open with this message. Press send there to reach me. If nothing opens, write to ${me.email}.` }]);
    setDraft('');
    location.href = `mailto:${me.email}?subject=${encodeURIComponent('Hello from your portfolio')}&body=${encodeURIComponent(text)}`;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(me.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="contact">
      <h1><b>Get in touch with me!</b> I’m looking for AI and data roles.</h1>
      <section className="chat" aria-label="Write to Ibrahim">
        <header>
          <img src={photo} width="56" height="56" alt="" />
          <b>{me.first}</b>
          <button type="button" onClick={copy}>
            {me.email} {copied ? <Check size={14} aria-label="Copied" /> : <Copy size={14} aria-label="Copy address" />}
          </button>
        </header>
        <div className="log" ref={log} aria-live="polite">
          {lines.map((l, i) => <p key={i} className={l.mine ? 'mine' : ''}>{l.text}</p>)}
        </div>
        <form onSubmit={send}>
          <input id="message" aria-label="Your message" placeholder="Your message" value={draft} onChange={(e) => setDraft(e.target.value)} autoComplete="off" />
          <button type="submit" aria-label="Write email" disabled={!draft.trim()}><ArrowUp size={18} /></button>
        </form>
      </section>
      <Footer />
    </main>
  );
}
