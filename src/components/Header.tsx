import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { me } from '../content';

const LINKS = [
  ['home', 'Home'],
  ['about', 'About'],
  ['works', 'Works'],
  ['contact', 'Contacts'],
] as const;

function Roll({ text }: { text: string }) {
  return (
    <span className="roll" data-text={text}>
      <span>{text}</span>
    </span>
  );
}

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10_000);
    return () => clearInterval(id);
  }, []);
  const part = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { timeZone: me.timeZone, ...o }).format(now);
  return (
    <time className="chip clock" dateTime={now.toISOString()} title="Local time in Surakarta">
      {part({ weekday: 'short' })} {part({ day: 'numeric', month: 'short' })}, {part({ hour: '2-digit', minute: '2-digit' })}
    </time>
  );
}

export default function Header({ route }: { route: string }) {
  const [open, setOpen] = useState(false);
  const current = route.startsWith('work-') ? 'works' : route === 'resume' ? 'about' : route;

  useEffect(() => setOpen(false), [route]);

  // Keys 1 to 4 jump between pages, matching the numbers in the menu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.metaKey || e.ctrlKey || e.altKey || (e.target as HTMLElement).closest('input, textarea')) return;
      const link = LINKS[Number(e.key) - 1];
      if (link) location.hash = link[0];
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className={`top${open ? ' open' : ''}`}>
      <nav aria-label="Main">
        <a className="logo" href="#home" aria-label="Ibrahim, home">
          ibrahim<i aria-hidden="true" />
        </a>
        <button type="button" className="burger" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div className="links">
          {LINKS.map(([id, label], i) => (
            <a key={id} href={`#${id}`} aria-current={current === id ? 'page' : undefined}>
              <small aria-hidden="true">{i + 1}</small>
              <Roll text={label} />
            </a>
          ))}
        </div>
      </nav>
      <div className="side">
        <Clock />
        <span className="chip status"><i aria-hidden="true" />{me.status}</span>
        <a className="chip dark" href="#contact">
          <Roll text="Contact me" /> <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
