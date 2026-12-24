import type { Work } from '../content';

export default function WorkIcon({ work }: { work: Work }) {
  if ('image' in work.icon) return <span className={`tile${work.icon.full ? ' full' : ''}`}><img src={work.icon.image} alt="" /></span>;
  switch (work.icon.glyph) {
    case 'credit':
      return (
        <span className="tile" style={{ background: '#0f4a3c' }}>
          <svg viewBox="0 0 60 60" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <circle key={i} cx={17 + (i % 3) * 13} cy={17 + Math.floor(i / 3) * 13} r="4.6" fill={i < 5 ? '#c8f26a' : '#3b7a69'} />
            ))}
          </svg>
        </span>
      );
    case 'sentiment':
      return (
        <span className="tile" style={{ background: '#ffcf3f' }}>
          <svg viewBox="0 0 60 60" aria-hidden="true" fill="#1a1408">
            <circle cx="21" cy="24" r="4" />
            <circle cx="39" cy="24" r="4" />
            <path d="M18 36 Q30 48 42 36" fill="none" stroke="#1a1408" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        </span>
      );
    case 'percent':
      return (
        <span className="tile" style={{ background: '#3a2fb8' }}>
          <svg viewBox="0 0 60 60" aria-hidden="true" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round">
            <circle cx="21" cy="21" r="5.5" />
            <circle cx="39" cy="39" r="5.5" />
            <path d="M41 17 19 43" />
          </svg>
        </span>
      );
    case 'tetris':
      return (
        <span className="tile" style={{ background: '#2b2a86' }}>
          <svg viewBox="0 0 60 60" aria-hidden="true" fill="#ff5a4d">
            <rect x="12" y="19" width="11" height="11" rx="1.5" />
            <rect x="24.5" y="19" width="11" height="11" rx="1.5" />
            <rect x="37" y="19" width="11" height="11" rx="1.5" />
            <rect x="24.5" y="31.500" width="11" height="11" rx="1.5" />
          </svg>
        </span>
      );
  }
}
