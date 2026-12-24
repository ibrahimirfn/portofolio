import type { Art as ArtName, Visual } from '../content';

const FACES = [
  { label: 'Negative', n: 1047, x: 118, y: 236, r: 98, fill: '#ff6b4a', mouth: 'M-34 42 Q0 8 34 42' },
  { label: 'Positive', n: 845, x: 286, y: 150, r: 88, fill: '#2fae6b', mouth: 'M-32 22 Q0 58 32 22' },
  { label: 'Neutral', n: 504, x: 272, y: 312, r: 68, fill: '#fff7dc', mouth: 'M-22 26 H22' },
];

function Sentiment() {
  return (
    <svg viewBox="0 0 400 440" role="img" aria-label="Three faces sized by the held-out reviews: 1,047 negative, 845 positive and 504 neutral">
      <rect width="400" height="440" fill="#ffcf3f" />
      {FACES.map((f) => (
        <g key={f.label} transform={`translate(${f.x} ${f.y})`}>
          <circle r={f.r} fill={f.fill} />
          <circle cx={-f.r * 0.32} cy="-14" r="8" fill="#1a1408" />
          <circle cx={f.r * 0.32} cy="-14" r="8" fill="#1a1408" />
          <path d={f.mouth} fill="none" stroke="#1a1408" strokeWidth="8" strokeLinecap="round" />
        </g>
      ))}
      <g fontSize="17" fontWeight="600" fill="#1a1408">
        <text x="24" y="42">2,396 held-out reviews</text>
        <text x="24" y="418">1,047 negative, 845 positive, 504 neutral</text>
      </g>
    </svg>
  );
}

function Credit() {
  return (
    <svg viewBox="0 0 400 440" role="img" aria-label="One hundred dots for one hundred bad loans, 56 of them highlighted as caught by the model">
      <rect width="400" height="440" fill="#0f4a3c" />
      {Array.from({ length: 100 }, (_, i) => (
        <circle key={i} cx={47 + (i % 10) * 34} cy={48 + Math.floor(i / 10) * 30} r="10.5" fill={i < 56 ? '#c8f26a' : '#2b6a5a'} />
      ))}
      <text x="37" y="380" fontSize="23" fontWeight="600" fill="#fff">56 of 100 bad loans caught</text>
      <text x="37" y="407" fontSize="16" fill="#c4ddd4">XGBoost, at application time</text>
    </svg>
  );
}

export function Art({ name }: { name: ArtName }) {
  return name === 'credit' ? <Credit /> : <Sentiment />;
}

export function Figure({ visual, color }: { visual: Visual; color: string }) {
  if ('art' in visual) {
    return (
      <div className={`figure figure-art ${visual.art}`}>
        <Art name={visual.art} />
      </div>
    );
  }
  return (
    <div className="figure" style={{ background: color }}>
      <img className={visual.pixel ? 'pixel' : ''} src={visual.image} alt={visual.alt} loading="lazy" />
    </div>
  );
}
