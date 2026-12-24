import { useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import { me, works } from './content';
import About from './pages/About';
import Contact from './pages/Contact';
import Home from './pages/Home';
import Resume from './pages/Resume';
import WorkDetail from './pages/WorkDetail';
import Works from './pages/Works';

const TITLES: Record<string, string> = { home: 'AI & Data', about: 'About', works: 'Works', contact: 'Contacts', resume: 'Résumé' };

function readRoute() {
  const id = location.hash.slice(1);
  if (id in TITLES || works.some((w) => `work-${w.id}` === id)) return id;
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const page = useRef<HTMLDivElement>(null);
  const work = works.find((w) => `work-${w.id}` === route);

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.title = `${work ? work.full : TITLES[route]} | ${me.name}`;
    page.current?.scrollTo(0, 0);
    // Blocks fade in as they enter the frame.
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        seen.unobserve(e.target);
      }),
      { root: page.current, rootMargin: '0px 0px -8% 0px' },
    );
    page.current?.querySelectorAll('.reveal').forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, [route, work]);

  return (
    <div className="frame">
      <div className="sky" aria-hidden="true"><i /><i /><i /><i /></div>
      <Header route={route} />
      <div className="page" ref={page} key={route} tabIndex={-1}>
        {work ? <WorkDetail work={work} /> : route === 'about' ? <About /> : route === 'works' ? <Works /> : route === 'contact' ? <Contact /> : route === 'resume' ? <Resume /> : <Home />}
      </div>
    </div>
  );
}
