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
      // Redrawing the head is the costly part, so skip it once it has settled.
      if (Math.abs(target.x - now.x) + Math.abs(target.y - now.y) > 0.004) {
        now.x += (target.x - now.x) * 0.09;
        now.y += (target.y - now.y) * 0.09;
        el.style.setProperty('--lx', now.x.toFixed(3));
        el.style.setProperty('--ly', now.y.toFixed(3));
      }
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

  const eye = (side: 'l' | 'r') => {
    const { shape, lash, crease, bag, cx } = EYES[side];
    return (
      <g>
        <clipPath id={`${uid}eye${side}`}><path d={shape} /></clipPath>
        <ellipse cx={cx} cy="221" rx="31" ry="13" fill="#a96a50" opacity=".34" filter={u('b5')} />
        <g clipPath={u(`eye${side}`)}>
          <rect x={cx - 34} y="205" width="68" height="36" fill="#f4eeee" />
          <g className="av-pupil">
            <circle cx={cx} cy="223" r="11" fill={u('iris')} />
            <circle cx={cx} cy="223" r="5" fill="#090606" />
            <circle cx={cx + 4} cy="219.500" r="2.3" fill="#fff" />
            <circle cx={cx - 3.500} cy="220" r="1.4" fill="#fff" opacity=".8" />
          </g>
          <path d={lash} fill="none" stroke="#2a1512" strokeWidth="7" opacity=".45" filter={u('b2')} />
          <rect className="av-lid" x={cx - 34} y="180" width="68" height="28" fill="#d3a089" />
        </g>
        <path d={lash} fill="none" stroke="#23120f" strokeWidth="2.4" strokeLinecap="round" />
        <path d={crease} fill="none" stroke="#8d5341" strokeWidth="1.6" strokeLinecap="round" opacity=".55" />
        <path d={bag} fill="none" stroke="#a4654f" strokeWidth="1.8" strokeLinecap="round" opacity=".5" filter={u('b1')} />
      </g>
    );
  };

  return (
    <button ref={ref} type="button" className={`avatar${happy ? ' happy' : ''}`} style={{ width: size }} onClick={onClick} aria-label={label ?? 'Illustrated portrait of Ibrahim'}>
      <svg viewBox="78 30 292 360" aria-hidden="true">
        <defs>
          <radialGradient id={`${uid}skin`} gradientUnits="userSpaceOnUse" cx="214" cy="220" r="185">
            <stop offset="0" stopColor="#f0c6b0" />
            <stop offset=".42" stopColor="#e4b19a" />
            <stop offset=".72" stopColor="#cc937c" />
            <stop offset="1" stopColor="#a26a57" />
          </radialGradient>
          <linearGradient id={`${uid}hair`} gradientUnits="userSpaceOnUse" x1="190" y1="40" x2="240" y2="230">
            <stop offset="0" stopColor="#3a2e32" />
            <stop offset=".45" stopColor="#1d1518" />
            <stop offset=".75" stopColor="#140d0f" />
            <stop offset="1" stopColor="#1d1315" />
          </linearGradient>
          <radialGradient id={`${uid}iris`}>
            <stop offset=".35" stopColor="#1a0e0c" />
            <stop offset=".85" stopColor="#3f261f" />
            <stop offset="1" stopColor="#1a0e0c" />
          </radialGradient>
          <linearGradient id={`${uid}lip`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d98a88" />
            <stop offset=".55" stopColor="#eba7a3" />
            <stop offset="1" stopColor="#d18b84" />
          </linearGradient>
          {[1, 2, 5, 9].map((n) => (
            <filter key={n} id={`${uid}b${n}`} x="-60%" y="-120%" width="220%" height="340%"><feGaussianBlur stdDeviation={n === 1 ? 0.8 : n} /></filter>
          ))}
          <clipPath id={`${uid}face`}><path d={FACE} /></clipPath>
          <clipPath id={`${uid}top`}><path d={HAIR} /></clipPath>
        </defs>

        <g className="av-back">
          <path d="M112 215 C96 170 100 110 150 80 H300 C350 100 350 170 332 222Z" fill="#140d0f" />
          <path d="M130 222 C114 212 104 210 97 211 C87 213 84 225 88 240 C93 260 102 276 111 285 C119 292 128 291 136 286Z" fill="#e2ab94" />
          <path d="M120 226 C108 217 98 218 97 228 C97 244 106 262 116 276 C108 258 112 246 120 242" fill="#b9775f" opacity=".6" filter={u('b2')} />
          <path d="M93 220 C90 232 97 252 106 268" fill="none" stroke="#ffe5d8" strokeWidth="3" strokeLinecap="round" opacity=".75" filter={u('b1')} />
          <path d="M316 228 C332 222 341 218 348 219 C358 221 361 232 357 246 C352 264 343 280 333 291 C326 298 318 298 310 292Z" fill="#dca38b" />
          <path d="M326 236 C338 226 347 226 348 236 C347 250 338 268 328 281 C336 264 334 254 326 250" fill="#ad6b55" opacity=".6" filter={u('b2')} />
          <path d="M353 229 C355 241 348 259 339 274" fill="none" stroke="#ffe5d8" strokeWidth="3" strokeLinecap="round" opacity=".6" filter={u('b1')} />
        </g>

        <path d={FACE} fill={u('skin')} />
        <g clipPath={u('face')}>
          <path d="M112 110 H332 V250 C326 205 312 160 296 142 C270 126 240 126 218 138 C190 146 160 148 146 156 C134 180 128 210 124 262 L112 262Z" fill="#8a4f3f" opacity=".5" filter={u('b5')} />
          <path d="M120 290 C140 340 176 374 221 376 C266 374 300 340 322 290 L330 400 H110Z" fill="#a4604f" opacity=".42" filter={u('b9')} />
          <path d="M318 200 C312 260 304 300 280 338 L330 330 V200Z" fill="#a4604f" opacity=".3" filter={u('b9')} />
          <ellipse cx="222" cy="358" rx="24" ry="10" fill="#fbdccd" opacity=".55" filter={u('b5')} />
        </g>

        <g clipPath={u('face')}>
          <path d="M112 160 H140 C134 182 130 206 130 246 L118 262Z" fill="#1d1315" opacity=".72" filter={u('b5')} />
          <path d="M334 150 H308 C315 178 318 206 317 248 L330 262Z" fill="#1d1315" opacity=".72" filter={u('b5')} />
        </g>

        <g className="av-face">
          <ellipse cx="160" cy="262" rx="24" ry="17" fill="#ea8f7c" opacity=".3" filter={u('b9')} />
          <ellipse cx="290" cy="262" rx="22" ry="17" fill="#ea8f7c" opacity=".3" filter={u('b9')} />
          {eye('l')}
          {eye('r')}
          <g className="av-brows" fill="#3a2a2a">
            <g opacity=".5" filter={u('b2')}><path d={BROW_L} /><path d={BROW_R} /></g>
            <g opacity=".82" filter={u('b1')}><path d={BROW_L} /><path d={BROW_R} /></g>
          </g>
        </g>

        <g className="av-nose">
          <path d="M207 222 C208 244 204 256 196 266 C188 276 190 288 202 288 L212 268 C216 250 214 234 207 222Z" fill="#b87560" opacity=".34" filter={u('b2')} />
          <path d="M244 222 C243 244 247 256 254 266 C262 276 260 288 248 288 L239 268 C235 250 237 234 244 222Z" fill="#a9654f" opacity=".42" filter={u('b2')} />
          <path d="M192 280 C196 291 212 288 217 291 C222 295 230 295 234 291 C240 288 254 291 258 280" fill="none" stroke="#a9634f" strokeWidth="4" strokeLinecap="round" opacity=".5" filter={u('b2')} />
          <path d="M202 286 C207 281 213 281 217 285 C212 286 207 285 202 286Z M248 286 C243 281 237 281 233 285 C238 286 243 285 248 286Z" fill="#3d1a14" stroke="#5a2a20" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M193 270 C187 277 189 286 196 287 M257 270 C263 277 261 286 254 287" fill="none" stroke="#a9634f" strokeWidth="2.2" strokeLinecap="round" opacity=".55" />
          <path d="M224 216 C223 236 223 250 224 262" stroke="#fff0e8" strokeWidth="9" strokeLinecap="round" opacity=".26" filter={u('b5')} />
          <ellipse cx="225" cy="274" rx="11" ry="7" fill="#fff" opacity=".62" filter={u('b2')} />
        </g>

        <g className="av-face">
          <path d="M180 315 C187 304 204 300 216 299 C222 301 228 301 234 299 C246 300 260 304 267 314 C262 318 258 316 254 313 C244 308 238 305 233 304 L217 304 C208 306 200 309 192 314 C188 318 184 318 180 315Z" fill="#59382f" opacity=".5" filter={u('b2')} />
          <g className="av-calm">
            <path d="M184 317 C196 311 207 306 216 305 C220 305 222 308 225 308 C228 308 230 305 234 305 C243 306 254 311 262 316 C248 321 238 322 224 322 C208 322 196 320 184 317Z" fill="#b87a78" />
            <path d="M186 318 C198 321 210 322 224 322 C238 322 250 321 260 317 C252 332 240 341 223 341 C206 341 194 331 186 318Z" fill={u('lip')} />
            <path d="M181 314 C190 320 208 322 224 321.500 C240 322 256 320 265 313" fill="none" stroke="#7d403c" strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx="221" cy="330" rx="17" ry="4" fill="#fff" opacity=".5" filter={u('b2')} />
            <path d="M206 346 C216 349 230 349 240 346" fill="none" stroke="#a05f4c" strokeWidth="4" strokeLinecap="round" opacity=".45" filter={u('b2')} />
          </g>
          <g className="av-smile">
            <path d="M178 312 C194 312 207 309 216 309 C220 309 222 311 225 311 C228 311 230 309 234 309 C244 309 256 311 268 311 C256 322 240 325 224 325 C206 325 190 322 176 311Z" fill="#b87a78" />
            <path d="M184 316 C196 322 210 324 224 324 C238 324 252 322 263 315 C254 332 241 342 223 342 C205 342 192 332 184 316Z" fill={u('lip')} />
            <path d="M172 308 C186 320 206 324 224 324 C242 324 260 319 274 307" fill="none" stroke="#7d403c" strokeWidth="2.4" strokeLinecap="round" />
            <ellipse cx="221" cy="332" rx="19" ry="4" fill="#fff" opacity=".55" filter={u('b2')} />
            <path d="M172 292 C165 300 163 309 166 317 M274 291 C281 299 283 308 280 316" fill="none" stroke="#a05f4c" strokeWidth="2.6" strokeLinecap="round" opacity=".6" filter={u('b1')} />
          </g>
        </g>

        <g className="av-shine" clipPath={u('face')}>
          <ellipse cx="196" cy="168" rx="36" ry="12" transform="rotate(-6 196 168)" fill="#fff" opacity=".34" filter={u('b5')} />
          <ellipse cx="152" cy="250" rx="11" ry="6" transform="rotate(-22 152 250)" fill="#fff" opacity=".26" filter={u('b2')} />
          <ellipse cx="294" cy="250" rx="9" ry="5" transform="rotate(22 294 250)" fill="#fff" opacity=".2" filter={u('b2')} />
        </g>

        <g className="av-hair">
          <path d={HAIR} fill={u('hair')} />
          <g clipPath={u('top')} fill="none" strokeLinecap="round">
            {STRANDS.map((d, i) => (
              <path key={d} d={d} stroke={['#6d5c62', '#080506', '#47393e', '#030202'][i % 4]} strokeWidth={[1.3, 4, 2.6, 2][i % 4]} opacity={[0.62, 0.6, 0.55, 0.8][i % 4]} />
            ))}
            <path d="M138 104 C160 78 196 62 236 62" stroke="#fff" strokeWidth="9" opacity=".3" filter={u('b5')} />
            <path d="M262 62 C282 76 294 92 300 112" stroke="#fff" strokeWidth="7" opacity=".26" filter={u('b5')} />
            <path d="M326 108 C338 116 344 128 343 144" stroke="#fff" strokeWidth="6" opacity=".24" filter={u('b2')} />
          </g>
        </g>
      </svg>
    </button>
  );
}

// Shapes are traced from Ibrahim's photo, in the photo's own pixel coordinates.
const FACE = 'M222 100 C290 100 322 150 323 195 C325 235 322 265 317 284 C312 306 306 326 293 344 C276 368 252 385 222 385 C192 385 166 368 150 344 C137 326 130 306 126 282 C121 258 120 230 121 195 C122 150 155 100 222 100Z';
const HAIR = 'M121 240 C116 212 112 190 104 173 C95 156 96 130 108 108 C112 96 118 88 134 81 C146 66 170 48 202 43 C224 36 250 34 270 44 C290 50 304 68 309 92 C332 93 351 109 354 131 C355 151 346 166 341 180 C337 200 334 222 327 236 C326 214 323 196 319 184 C313 172 310 158 305 146 C301 134 292 128 282 124 C270 114 246 111 232 115 C218 118 216 130 202 134 C184 137 162 138 146 143 C141 152 140 162 133 174 C127 190 124 212 121 240Z';
const BROW_L = 'M146 201 C154 195 163 191 174 190.500 C186 190 195 194 202 199 C194 200 186 200 178 201 C168 202 158 205 150 205 C147 204 145 203 146 201Z';
const BROW_R = 'M249 200 C256 195 264 193 274 193.500 C286 194 296 198 304 202 C303 205 299 206 294 206.500 C286 206 278 202 268 201 C261 200 255 200 249 200Z';
const EYES = {
  l: {
    cx: 181,
    shape: 'M155 228 C162 220.500 171 215.500 183 215.500 C193 216 200 222 206 231 C196 235 188 234 180 234 C169 233.500 161 231.500 155 228Z',
    lash: 'M150 229 C160 220.500 171 215.500 183 215.500 C193 216 200 222 206 231',
    crease: 'M158 215 C167 208 176 206.500 185 207.500 C193 209 199 213 204 219',
    bag: 'M162 238 C173 243 188 243 200 238',
  },
  r: {
    cx: 270,
    shape: 'M245 231 C251 222 258 216.500 269 216 C281 216 290 221 297 228 C291 232 282 234 271 234 C262 234 253 233.500 245 231Z',
    lash: 'M245 231 C251 222 258 216.500 269 216 C281 216 291 221 301 230',
    crease: 'M247 219 C252 213 259 209 267 208 C277 207.500 286 210 294 216',
    bag: 'M251 238 C263 243 278 243 289 238',
  },
};
// Locks rise from the left temple to the parting, then sweep over to the right.
const wobble = (i: number, by: number) => Math.round(Math.sin(i * 12.9898) * by * 10) / 10;
const STRANDS = [
  ...Array.from({ length: 26 }, (_, i) => {
    const k = i / 25;
    return `M${102 + k * 66 + wobble(i, 3)} ${164 - k * 26} C${112 + k * 62} ${112 - k * 4 + wobble(i + 3, 5)} ${158 + k * 38} ${70 + k * 34 + wobble(i + 7, 6)} ${222 + wobble(i, 12)} ${48 + k * 74 + wobble(i + 5, 4)}`;
  }),
  ...Array.from({ length: 24 }, (_, i) => {
    const k = i / 23;
    return `M${212 + wobble(i, 8)} ${46 + k * 62} C${250 + wobble(i + 2, 7)} ${42 + k * 58} ${290 - k * 12} ${64 + k * 42 + wobble(i + 4, 5)} ${324 - k * 34 + wobble(i + 6, 5)} ${150 - k * 24}`;
  }),
  ...Array.from({ length: 12 }, (_, i) => `M${306 + i * 3} ${92 + i} C${324 + i * 2.5} ${106 + i * 2 + wobble(i, 4)} ${334 + i * 2} ${134 + i} ${318 + i * 2.4} ${184 + i * 2 + wobble(i, 8)}`),
];
