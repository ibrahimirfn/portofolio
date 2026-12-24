import { ArrowUpRight } from 'lucide-react';
import { Figure } from '../components/Art';
import Footer from '../components/Footer';
import { works } from '../content';

const COUNT = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

export default function Works() {
  return (
    <main className="works">
      <h1><b>{COUNT[works.length] ?? works.length} projects,</b> from credit models to a game.</h1>
      <ul>
        {works.map((w) => (
          <li key={w.id} className="reveal">
            <a href={`#work-${w.id}`}>
              <div className="card">
                <Figure visual={w.cover} color={w.color} />
                <i aria-hidden="true"><ArrowUpRight size={18} /></i>
              </div>
              <h2>{w.full}</h2>
              <p>{w.kind}</p>
            </a>
          </li>
        ))}
      </ul>
      <Footer />
    </main>
  );
}
