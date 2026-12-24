import { useEffect, useId, useRef } from 'react';

type Props = { size?: string; happy?: boolean; label?: string; onClick?: () => void };

/** Illustrated head that watches the pointer. Each layer moves by its own depth, which fakes the 3D turn. */
export default function Avatar({ size = '260px', happy = false, label, onClick }: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const uid = useId().replace(/:/g, '');
  const u = (name: string) => `url(#${uid}${name})`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let lastMove = 0;
    let frame = 0;

    const onMove = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const dx = e.clientX - (box.left + box.width / 2);
      const dy = e.clientY - (box.top + box.height / 2);
      target.x = Math.max(-1, Math.min(1, dx / 420));
      target.y = Math.max(-1, Math.min(1, dy / 320));
      lastMove = performance.now();
    };
    const tick = (t: number) => {
      // With no pointer around (touch, or an idle mouse) the head glances about by itself.
      if (t - lastMove > 5000) {
        target.x = Math.sin(t / 1900) * 0.5;
        target.y = Math.sin(t / 2700) * 0.25;
      }
      now.x += (target.x - now.x) * 0.09;
      now.y += (target.y - now.y) * 0.09;
      el.style.setProperty('--lx', now.x.toFixed(3));
      el.style.setProperty('--ly', now.y.toFixed(3));
      frame = requestAnimationFrame(tick);
    };

    if (still) return;
    window.addEventListener('pointermove', onMove);
    frame = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  const eye = (cx: number, side: 'l' | 'r') => (
    <g>
      <clipPath id={`${uid}eye${side}`}>
        <path d={`M${cx - 31} 268 C${cx - 20} 247 ${cx + 18} 245 ${cx + 31} 266 C${cx + 20} 284 ${cx - 18} 286 ${cx - 31} 268Z`} />
      </clipPath>
      <ellipse cx={cx} cy="262" rx="42" ry="27" fill="#8a4a28" opacity=".28" filter={u('b8')} />
      <g clipPath={u(`eye${side}`)}>
        <rect x={cx - 36} y="238" width="72" height="56" fill="#f7f2ee" />
        <rect x={cx - 36} y="240" width="72" height="16" fill="#5d3a2a" opacity=".45" filter={u('b4')} />
        <g className="av-pupil">
          <circle cx={cx} cy="265" r="17.5" fill={u('iris')} />
          <circle cx={cx} cy="265" r="8" fill="#0b0605" />
          <circle cx={cx + 6} cy="258" r="4.6" fill="#fff" />
          <circle cx={cx - 6} cy="272" r="2.2" fill="#fff" opacity=".6" />
        </g>
        <rect className="av-lid" x={cx - 36} y="192" width="72" height="50" fill="#d9a079" />
      </g>
      <path d={`M${cx - 32} 268 C${cx - 20} 245 ${cx + 18} 243 ${cx + 32} 266`} fill="none" stroke="#24130d" strokeWidth="5" strokeLinecap="round" />
      <path d={`M${cx - 26} 249 C${cx - 14} 237 ${cx + 14} 236 ${cx + 27} 248`} fill="none" stroke="#9a5c38" strokeWidth="2.5" strokeLinecap="round" opacity=".7" />
      <path d={`M${cx - 20} 283 C${cx - 8} 289 ${cx + 8} 289 ${cx + 20} 282`} fill="none" stroke="#a9683f" strokeWidth="2" strokeLinecap="round" opacity=".6" />
    </g>
  );

  return (
    <button ref={ref} type="button" className={`avatar${happy ? ' happy' : ''}`} style={{ width: size }} onClick={onClick} aria-label={label ?? 'Illustrated portrait of Ibrahim'}>
      <svg viewBox="20 10 360 440" aria-hidden="true">
        <defs>
          <radialGradient id={`${uid}skin`} cx=".42" cy=".36" r=".72">
            <stop offset="0" stopColor="#f9d6b4" />
            <stop offset=".5" stopColor="#e6b18a" />
            <stop offset=".85" stopColor="#c48a62" />
            <stop offset="1" stopColor="#a56a48" />
          </radialGradient>
          <linearGradient id={`${uid}hair`} x1=".2" y1="0" x2=".7" y2="1">
            <stop offset="0" stopColor="#4a3a36" />
            <stop offset=".4" stopColor="#1f1614" />
            <stop offset="1" stopColor="#0d0808" />
          </linearGradient>
          <radialGradient id={`${uid}iris`}>
            <stop offset=".3" stopColor="#1d0f0a" />
            <stop offset=".8" stopColor="#4d2a19" />
            <stop offset="1" stopColor="#1d0f0a" />
          </radialGradient>
          <linearGradient id={`${uid}lip`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c27a6b" />
            <stop offset="1" stopColor="#dc9684" />
          </linearGradient>
          <filter id={`${uid}b2`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2" /></filter>
          <filter id={`${uid}b4`} x="-50%" y="-80%" width="200%" height="260%"><feGaussianBlur stdDeviation="4" /></filter>
          <filter id={`${uid}b8`} x="-60%" y="-90%" width="220%" height="280%"><feGaussianBlur stdDeviation="9" /></filter>
          <clipPath id={`${uid}face`}><path d={FACE} /></clipPath>
          <clipPath id={`${uid}top`}><path d={HAIR} /></clipPath>
        </defs>

        <g className="av-back">
          <path d="M84 250 C62 180 72 96 140 62 C200 34 290 44 318 100 C336 150 332 210 316 250Z" fill="#0d0808" />
          {[0, 1].map((i) => (
            <g key={i} transform={i ? 'translate(400 0) scale(-1 1)' : undefined}>
              <path d="M120 230 C76 208 50 230 54 268 C58 306 78 334 120 326Z" fill={u('skin')} />
              <path d="M90 250 C74 238 64 250 68 272 C71 292 80 306 91 304" fill="none" stroke="#8f4f30" strokeWidth="6" strokeLinecap="round" opacity=".55" filter={u('b2')} />
              <path d="M61 254 C60 246 66 240 72 240" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".6" filter={u('b2')} />
            </g>
          ))}
        </g>

        <path d={FACE} fill={u('skin')} />
        <g clipPath={u('face')}>
          <path d="M70 90 H330 V190 C290 172 250 176 200 178 C150 180 118 190 100 262 L70 262Z" fill="#6b3a22" opacity=".55" filter={u('b8')} />
          <ellipse cx="200" cy="452" rx="100" ry="36" fill="#7d4527" opacity=".6" filter={u('b8')} />
        </g>

        <g className="av-face">
          <ellipse cx="130" cy="318" rx="26" ry="20" fill="#e2664f" opacity=".3" filter={u('b8')} />
          <ellipse cx="270" cy="318" rx="26" ry="20" fill="#e2664f" opacity=".3" filter={u('b8')} />
          {eye(149, 'l')}
          {eye(251, 'r')}
          <g className="av-brows" fill="#21130e">
            <path d="M112 232 C122 214 152 208 182 219 C184 224 183 229 180 230 C156 223 134 224 112 232Z" />
            <path d="M288 232 C278 214 248 208 218 219 C216 224 217 229 220 230 C244 223 266 224 288 232Z" />
          </g>
        </g>

        <g className="av-nose">
          <path d="M184 262 C180 292 172 306 172 320 C174 332 226 332 228 320 C228 306 220 292 216 262Z" fill="#b06d44" opacity=".35" filter={u('b8')} />
          <ellipse cx="200" cy="316" rx="22" ry="16" fill="#eab48a" filter={u('b4')} />
          <path d="M173 322 C177 334 188 329 192 331 C197 336 203 336 208 331 C212 329 223 334 227 322" fill="none" stroke="#8d4d2e" strokeWidth="4" strokeLinecap="round" opacity=".75" />
          <ellipse cx="195" cy="307" rx="7" ry="9" fill="#fff" opacity=".75" filter={u('b2')} />
          <path d="M196 250 C194 268 194 280 195 290" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".2" filter={u('b2')} />
        </g>

        <g className="av-face">
          <path d="M154 356 C170 344 188 346 200 349 C212 346 230 344 246 356 C230 352 214 354 200 355 C186 354 170 352 154 356Z" fill="#3a2118" opacity=".5" filter={u('b2')} />
          <g className="av-calm">
            <path d="M160 371 C176 362 190 359 200 363 C210 359 224 362 240 371 C226 374 176 374 160 371Z" fill="#b36a5c" />
            <path d="M160 371 C176 374 226 374 240 371 C230 390 214 394 200 394 C186 394 170 390 160 371Z" fill={u('lip')} />
            <path d="M154 366 C174 377 226 377 246 366" fill="none" stroke="#7d4038" strokeWidth="2.6" strokeLinecap="round" />
            <ellipse cx="196" cy="383" rx="15" ry="3.6" fill="#fff" opacity=".6" filter={u('b2')} />
          </g>
          <g className="av-smile">
            <path d="M154 366 C178 372 222 372 246 366 C238 388 220 396 200 396 C180 396 162 388 154 366Z" fill="#8a3f38" />
            <path d="M160 368 C180 373 220 373 240 368 C234 380 218 385 200 385 C182 385 166 380 160 368Z" fill="#fff" />
            <path d="M149 362 C174 373 226 373 251 362" fill="none" stroke="#b36a5c" strokeWidth="5" strokeLinecap="round" />
            <path d="M163 383 C178 397 222 397 237 383 C230 402 214 407 200 407 C186 407 170 402 163 383Z" fill={u('lip')} />
            <path d="M144 356 C141 361 142 366 146 369 M256 356 C259 361 258 366 254 369" fill="none" stroke="#a9683f" strokeWidth="2.6" strokeLinecap="round" opacity=".7" />
          </g>
        </g>

        <g className="av-shine" clipPath={u('face')}>
          <ellipse cx="150" cy="200" rx="34" ry="12" transform="rotate(-14 150 200)" fill="#fff" opacity=".42" filter={u('b4')} />
          <ellipse cx="116" cy="302" rx="13" ry="7" transform="rotate(-24 116 302)" fill="#fff" opacity=".6" filter={u('b2')} />
          <ellipse cx="282" cy="300" rx="11" ry="6" transform="rotate(24 282 300)" fill="#fff" opacity=".45" filter={u('b2')} />
          <ellipse cx="192" cy="424" rx="17" ry="5" fill="#fff" opacity=".4" filter={u('b2')} />
        </g>

        <g className="av-hair">
          <path d={HAIR} fill={u('hair')} />
          <g clipPath={u('top')} fill="none" strokeLinecap="round">
            <g stroke="#000" strokeWidth="5" opacity=".55">
              <path d="M112 176 C130 128 170 100 226 92" />
              <path d="M150 176 C176 134 218 116 270 116" />
              <path d="M214 172 C240 146 276 140 312 156" />
              <path d="M92 150 C104 108 138 76 184 62" />
            </g>
            <g stroke="#8d7770" strokeWidth="4" opacity=".55">
              <path d="M104 160 C120 116 160 88 214 80" />
              <path d="M136 172 C160 128 206 106 258 104" />
              <path d="M192 172 C220 140 262 128 304 140" />
            </g>
            <path d="M118 112 C146 74 196 58 246 64" stroke="#fff" strokeWidth="13" opacity=".5" filter={u('b4')} />
            <path d="M134 98 C156 78 184 68 212 68" stroke="#fff" strokeWidth="5" opacity=".75" filter={u('b2')} />
            <path d="M286 92 C304 104 314 122 318 142" stroke="#fff" strokeWidth="8" opacity=".35" filter={u('b4')} />
          </g>
        </g>
      </svg>
    </button>
  );
}

const FACE = 'M200 92 C276 92 314 148 312 236 C313 300 304 344 278 384 C258 414 232 430 200 430 C168 430 142 414 122 384 C96 344 87 300 88 236 C86 148 124 92 200 92Z';
const HAIR = 'M84 262 C68 210 60 150 84 108 C102 66 150 30 214 28 C262 24 306 48 320 82 C344 96 348 150 334 190 C330 222 324 244 316 262 C318 232 316 206 306 190 C296 174 284 166 268 160 C246 172 214 176 178 174 C150 174 126 182 112 198 C98 216 90 238 84 262Z';
