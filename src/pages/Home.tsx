import { useEffect, useState } from 'react';
import Avatar from '../components/Avatar';
import Footer from '../components/Footer';
import WorkIcon from '../components/WorkIcon';
import { me, works } from '../content';

const covers = works.flatMap((w) => ('image' in w.cover ? [w.cover.image] : []));
let alreadyLoaded = false;

/** Loads the project covers up front, so the Works page opens without gaps. */
function usePreload() {
  const [done, setDone] = useState(alreadyLoaded ? covers.length : 0);
  useEffect(() => {
    if (alreadyLoaded) return;
    let alive = true;
    const step = () => alive && setDone((n) => Math.min(covers.length, n + 1));
    covers.forEach((src) => {
      const img = new Image();
      img.onload = img.onerror = step;
      img.src = src;
    });
    const giveUp = setTimeout(() => alive && setDone(covers.length), 4000);
    return () => {
      alive = false;
      clearTimeout(giveUp);
    };
  }, []);
  const percent = Math.round((done / covers.length) * 100);
  if (percent === 100) alreadyLoaded = true;
  return percent;
}

export default function Home() {
  const percent = usePreload();
  const ready = percent === 100;
  const [hint, setHint] = useState<string | null>(null);
  const [greet, setGreet] = useState(0);
  const greetings = ['welcome!', 'halo! apa kabar?', 'pick a project', 'that tickles'];
  const bubble = ready ? (hint ?? greetings[greet % greetings.length]) : `loading ${percent}%`;

  return (
    <main className={`home${ready ? ' ready' : ''}`}>
      <h1 className="sr">{me.name}, {me.role}, based in {me.place}</h1>
      <div className="stage">
        <p className="bubble" key={bubble}>{bubble}</p>
        <Avatar size="clamp(170px, 27vh, 250px)" happy={hint !== null || greet % 4 === 3} label="Say hello to Ibrahim" onClick={() => setGreet(greet + 1)} />
        <p className="intro">{me.intro[0]} <br />{me.intro[1]}</p>
      </div>
      <nav className="orbit" aria-label="Selected projects">
        {works.map((w, i) => (
          <a
            key={w.id}
            className={`app app-${i}`}
            href={`#work-${w.id}`}
            onPointerEnter={() => setHint(w.hint)}
            onPointerLeave={() => setHint(null)}
            onFocus={() => setHint(w.hint)}
            onBlur={() => setHint(null)}
          >
            <span className="bob" style={{ animationDelay: `${i * -1.3}s` }}>
              <WorkIcon work={w} />
              <span>{w.name}</span>
            </span>
          </a>
        ))}
      </nav>
      <Footer />
    </main>
  );
}
