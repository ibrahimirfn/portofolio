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
      <g className={`av-eye-${side}`}>
        <clipPath id={`${uid}eye${side}`}><path d={shape} /></clipPath>
        <ellipse cx={cx} cy="362" rx="62" ry="27" fill="#8a4a2e" opacity=".3" filter={u('b9')} />
        <g clipPath={u(`eye${side}`)}>
          <rect x={cx - 70} y="335" width="140" height="64" fill="#f8f3f0" />
          <g className="av-pupil">
            <circle cx={cx} cy="367" r="23.500" fill={u('iris')} />
            <circle cx={cx} cy="367" r="11" fill="#070404" />
            <circle cx={cx + 7} cy="357" r="5" fill="#fff" />
            <circle cx={cx - 7} cy="372" r="2.6" fill="#fff" opacity=".55" />
          </g>
          <path d={lash} fill="none" stroke="#2a1512" strokeWidth="15" opacity=".42" filter={u('b4')} />
          <path className="av-low" d={`M${cx - 70} 384 Q${cx} 372 ${cx + 70} 384 V410 H${cx - 70}Z`} fill="#c98a66" />
          <path className="av-lid" d={`M${cx - 74} 280 H${cx + 74} V334 Q${cx} 346 ${cx - 74} 334Z`} fill="#c4835f" stroke="#1c0f0c" strokeWidth="5" />
        </g>
        <path className="av-lash" d={lash} fill="none" stroke="#1c0f0c" strokeWidth="6" strokeLinecap="round" />
        <path d={crease} fill="none" stroke="#7d412a" strokeWidth="3" strokeLinecap="round" opacity=".6" />
        <path d={bag} fill="none" stroke="#95573a" strokeWidth="4" strokeLinecap="round" opacity=".4" filter={u('b2')} />
      </g>
    );
  };

  return (
    <button ref={ref} type="button" className={`avatar${happy ? ' happy' : ''}`} style={{ width: size }} onClick={onClick} aria-label={label ?? 'Illustrated portrait of Ibrahim'}>
      <svg viewBox="26 14 616 730" aria-hidden="true">
        <defs>
          <radialGradient id={`${uid}skin`} gradientUnits="userSpaceOnUse" cx="312" cy="360" r="400">
            <stop offset="0" stopColor="#eab48e" />
            <stop offset=".4" stopColor="#dd9f77" />
            <stop offset=".72" stopColor="#c5835d" />
            <stop offset="1" stopColor="#97583b" />
          </radialGradient>
          <linearGradient id={`${uid}ear`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d3936c" />
            <stop offset="1" stopColor="#bd7a56" />
          </linearGradient>
          <linearGradient id={`${uid}hair`} gradientUnits="userSpaceOnUse" x1="280" y1="20" x2="340" y2="400">
            <stop offset="0" stopColor="#37333a" />
            <stop offset=".4" stopColor="#1b181c" />
            <stop offset="1" stopColor="#121013" />
          </linearGradient>
          <radialGradient id={`${uid}iris`}>
            <stop offset=".3" stopColor="#1f110c" />
            <stop offset=".82" stopColor="#4b2b1e" />
            <stop offset="1" stopColor="#170c09" />
          </radialGradient>
          <linearGradient id={`${uid}lip`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c9777a" />
            <stop offset=".5" stopColor="#dc9290" />
            <stop offset="1" stopColor="#b96f69" />
          </linearGradient>
          {[2, 4, 9, 18].map((n) => (
            <filter key={n} id={`${uid}b${n}`} x="-60%" y="-120%" width="220%" height="340%"><feGaussianBlur stdDeviation={n} /></filter>
          ))}
          <clipPath id={`${uid}face`}><path d={FACE} /></clipPath>
          <clipPath id={`${uid}top`}><path d={HAIR} /></clipPath>
          <clipPath id={`${uid}mouth`}><path d={MOUTH} /></clipPath>
        </defs>

        <g className="av-back">
          <path d="M140 200 H520 L570 300 L564 440 H500 V300 H160 V440 H112 L110 300Z" fill="#141114" />
          <path d="M112 416 C98 402 78 398 62 405 C44 413 38 438 42 466 C47 500 62 532 80 554 C96 572 114 572 160 556 V416Z" fill={u('ear')} />
          <path d="M116 442 C98 420 76 418 66 432 C60 456 74 504 98 536 C92 508 98 484 116 474" fill="#8a4a30" opacity=".6" filter={u('b4')} />
          <path d="M54 424 C46 450 58 498 78 532" fill="none" stroke="#ffdcc4" strokeWidth="6" strokeLinecap="round" opacity=".5" filter={u('b2')} />
          <path d="M500 430 C556 420 584 416 602 423 C622 431 630 452 626 480 C621 514 606 546 588 566 C572 584 548 584 500 566Z" fill={u('ear')} />
          <path d="M548 456 C566 434 590 432 600 446 C606 470 592 518 568 550 C574 520 566 496 548 488" fill="#8a4a30" opacity=".6" filter={u('b4')} />
          <path d="M614 442 C622 466 612 508 592 542" fill="none" stroke="#ffdcc4" strokeWidth="6" strokeLinecap="round" opacity=".45" filter={u('b2')} />
        </g>

        <path d={FACE} fill={u('skin')} />
        <g clipPath={u('face')}>
          <path d="M90 100 H560 V330 C540 260 520 214 480 190 C420 172 230 172 176 190 C140 220 126 280 118 340 L90 340Z" fill="#7a3f27" opacity=".5" filter={u('b9')} />
          <path d="M96 450 C126 600 200 704 322 712 C446 706 520 610 556 450 L580 760 H80Z" fill="#8f4e33" opacity=".5" filter={u('b18')} />
          <path d="M142 520 C170 600 220 650 262 676 C210 664 150 620 126 540Z M510 520 C482 600 432 650 388 676 C444 664 502 620 526 540Z" fill="#8f4e33" opacity=".32" filter={u('b18')} />
          <ellipse cx="320" cy="682" rx="44" ry="17" fill="#f6cba8" opacity=".5" filter={u('b9')} />
        </g>
        <path d={SIDEBURNS} fill="#141114" opacity=".85" filter={u('b4')} clipPath={u('face')} />

        <g className="av-face">
          <ellipse cx="180" cy="456" rx="48" ry="32" fill="#de7f5c" opacity=".26" filter={u('b18')} />
          <ellipse cx="470" cy="456" rx="48" ry="32" fill="#de7f5c" opacity=".26" filter={u('b18')} />
          {eye('l')}
          {eye('r')}
          <g className="av-brows">
            <g fill="#221816">
              <path d={BROW_L} opacity=".5" filter={u('b4')} />
              <path d={BROW_R} opacity=".5" filter={u('b4')} />
              <path d={BROW_L} opacity=".85" filter={u('b2')} />
              <path d={BROW_R} opacity=".85" filter={u('b2')} />
            </g>
          </g>
        </g>

        <g className="av-nose">
          <path d="M288 366 C292 410 284 436 268 456 C252 476 258 498 280 498 L300 462 C306 428 302 394 288 366Z" fill="#9a5638" opacity=".32" filter={u('b4')} />
          <path d="M360 366 C356 410 364 436 380 456 C396 476 390 498 368 498 L348 462 C342 428 346 394 360 366Z" fill="#8c4a2f" opacity=".4" filter={u('b4')} />
          <path d="M264 482 C272 502 298 494 308 501 C318 507 332 507 342 501 C352 494 376 502 386 482" fill="none" stroke="#8a4a30" strokeWidth="7" strokeLinecap="round" opacity=".6" filter={u('b4')} />
          <path d="M277 490 C284 477 297 475 306 488 C298 493 287 494 277 490Z M373 490 C366 477 353 475 344 488 C352 493 363 494 373 490Z" fill="#2c110b" filter={u('b2')} />
          <path d="M262 464 C253 477 257 491 268 493 M388 464 C397 477 393 491 382 493" fill="none" stroke="#8a4a30" strokeWidth="4" strokeLinecap="round" opacity=".55" />
          <path d="M325 356 C322 396 322 424 326 440" stroke="#ffe3cb" strokeWidth="15" strokeLinecap="round" opacity=".32" filter={u('b9')} />
          <ellipse cx="324" cy="456" rx="17" ry="11" fill="#fff" opacity=".5" filter={u('b4')} />
        </g>

        <g className="av-face">
          <g className="av-calm">
            <path d="M230 566 C254 556 276 544 299 541 C308 540 314 545 321 545 C328 545 334 540 343 541 C366 544 390 555 412 564 C384 572 350 570 321 570 C290 570 256 573 230 566Z" fill="#a0615a" />
            <path d="M242 568 C264 572 292 570 321 570 C350 570 378 572 401 566 C383 594 355 607 321 607 C287 607 259 595 242 568Z" fill={u('lip')} />
            <path d="M221 560 C236 570 264 568 291 566 C304 565 312 570 321 570 C330 570 338 565 351 566 C379 568 406 568 422 556" fill="none" stroke="#5f2a24" strokeWidth="4.500" strokeLinecap="round" />
            <ellipse cx="316" cy="587" rx="32" ry="7" fill="#fff" opacity=".42" filter={u('b4')} />
            <path d="M290 624 C308 631 334 631 352 624" fill="none" stroke="#8a4a30" strokeWidth="8" strokeLinecap="round" opacity=".5" filter={u('b4')} />
            <path d="M206 544 C202 556 204 568 210 576 M438 540 C442 552 440 564 434 572" fill="none" stroke="#8a4a30" strokeWidth="5" strokeLinecap="round" opacity=".5" filter={u('b2')} />
          </g>
          <g className="av-smile">
            <path d={MOUTH} fill="#3b0f12" />
            <g clipPath={u('mouth')}>
              <ellipse cx="324" cy="628" rx="54" ry="26" fill="#d0626a" />
              <path d="M214 540 H430 V566 C404 588 362 596 320 596 C280 596 240 588 218 566Z" fill="#fff8f0" />
              <path d="M320 560 V602 M290 560 V600 M350 560 V600 M264 560 V594 M377 560 V594 M242 560 V586 M399 560 V586" stroke="#d8c7bb" strokeWidth="2" opacity=".55" />
              <path d="M214 556 C260 572 380 572 426 554" fill="none" stroke="#3b0f12" strokeWidth="10" opacity=".35" filter={u('b4')} />
            </g>
            <path d="M212 553 C246 548 274 538 299 536 C309 536 315 540 321 540 C327 540 333 536 343 536 C368 538 398 546 427 551 C394 564 356 564 321 564 C286 564 246 566 212 553Z" fill="#a0615a" />
            <path d="M220 558 C236 602 274 622 320 622 C366 622 402 600 420 556 C416 610 372 643 320 643 C268 643 226 612 220 558Z" fill={u('lip')} />
            <ellipse cx="318" cy="632" rx="34" ry="5" fill="#fff" opacity=".45" filter={u('b4')} />
            <path d="M212 500 C190 520 184 548 192 576 M430 498 C452 518 458 546 450 574" fill="none" stroke="#8a4a30" strokeWidth="6" strokeLinecap="round" opacity=".55" filter={u('b4')} />
          </g>
        </g>

        <g className="av-shine" clipPath={u('face')}>
          <ellipse cx="250" cy="226" rx="50" ry="22" transform="rotate(-8 250 226)" fill="#fff" opacity=".3" filter={u('b18')} />
          <ellipse cx="404" cy="224" rx="42" ry="20" transform="rotate(8 404 224)" fill="#fff" opacity=".22" filter={u('b18')} />
          <ellipse cx="172" cy="428" rx="26" ry="11" transform="rotate(-24 172 428)" fill="#fff" opacity=".3" filter={u('b9')} />
          <ellipse cx="476" cy="428" rx="24" ry="10" transform="rotate(24 476 428)" fill="#fff" opacity=".24" filter={u('b9')} />
        </g>

        <g className="av-hair">
          <path d={HAIR} fill={u('hair')} />
          {LOCKS.map(({ d, shine, tone }) => (
            <g key={d}>
              <path d={d} fill={['#1a171b', '#242026', '#131114'][tone]} />
              <path d={shine} fill="none" stroke="#8a8390" strokeWidth="2" strokeLinecap="round" opacity={[0.28, 0.42, 0.16][tone]} />
            </g>
          ))}
          <g fill="none" strokeLinecap="round" clipPath={u('top')}>
            <path d="M178 120 C220 72 280 56 344 58" stroke="#fff" strokeWidth="16" opacity=".2" filter={u('b9')} />
            <path d="M430 74 C486 96 528 134 552 186" stroke="#fff" strokeWidth="13" opacity=".16" filter={u('b9')} />
          </g>
        </g>
      </svg>
    </button>
  );
}

// Shapes are traced from Ibrahim's photo, in the photo's own pixel coordinates.
const FACE = 'M325 110 C440 110 530 170 545 290 C552 360 552 420 547 470 C543 530 532 576 512 610 C490 648 450 688 408 712 C378 727 350 730 324 730 C298 730 270 726 242 711 C198 688 160 648 138 608 C120 574 111 530 107 480 C102 420 100 360 106 300 C120 170 210 110 325 110Z';
const HAIR = 'M106 452 C94 410 88 360 87 310 C82 272 82 238 92 212 C104 186 116 162 134 142 C150 112 176 90 204 70 C234 42 268 30 304 32 C330 26 372 26 402 36 C434 42 462 58 486 80 C520 94 548 118 562 150 C582 178 594 214 594 256 C598 300 594 344 584 384 C580 410 574 428 566 446 L542 440 C545 400 543 360 533 326 C528 296 522 262 510 232 C502 208 490 190 470 176 C430 160 380 152 326 152 C270 152 226 160 186 178 C164 196 154 222 146 252 C138 282 124 312 114 344 C108 380 108 416 106 452Z';
const SIDEBURNS = 'M80 290 H136 C122 340 118 390 117 462 L80 478Z M580 290 H522 C536 340 539 390 538 462 L580 478Z';
const MOUTH = 'M222 556 C258 566 290 562 320 562 C352 562 382 565 418 554 C404 600 366 626 320 626 C274 626 236 602 222 556Z';
const BROW_L = 'M148 318 C162 298 184 285 211 280 C236 277 262 283 284 297 C285 305 283 311 277 313 C254 305 232 303 210 305 C188 307 168 312 148 318Z';
const BROW_R = 'M502 319 C488 299 466 286 439 281 C414 278 389 284 367 298 C366 306 368 312 374 314 C397 306 419 304 441 306 C463 308 483 313 502 319Z';
const EYES = {
  l: {
    cx: 225,
    shape: 'M162 375 C178 359 200 348 225 347 C250 348 266 360 276 379 C259 388 241 391 222 391 C200 391 180 386 162 375Z',
    lash: 'M155 374 C176 357 200 347 225 347 C250 348 266 360 276 379',
    crease: 'M174 352 C190 336 208 330 228 331 C247 333 260 342 269 354',
    bag: 'M182 399 C206 409 236 409 260 398',
  },
  r: {
    cx: 425,
    shape: 'M374 379 C384 360 400 348 425 347 C450 348 472 359 488 375 C470 386 450 391 428 391 C409 391 391 388 374 379Z',
    lash: 'M374 379 C384 360 400 348 425 347 C450 347 474 357 495 374',
    crease: 'M381 354 C390 342 403 333 422 331 C442 330 460 336 476 352',
    bag: 'M390 398 C414 409 444 409 468 399',
  },
};
// The crop is built from short overlapping locks, back to front. The top row stands up a little and breaks the
// outline, the last row falls onto the forehead, and the sides stay clipped close.
const wobble = (i: number, by: number) => Math.round(Math.sin(i * 12.9898) * by * 10) / 10;
const lock = (i: number, x: number, y: number, dx: number, dy: number, w: number) => {
  const n = (v: number) => Math.round(v * 10) / 10;
  const len = Math.hypot(dx, dy);
  const [px, py] = [(-dy / len) * w, (dx / len) * w];
  const bend = 0.5 + wobble(i, 0.35);
  const [mx, my] = [x + dx * 0.55 + px * bend, y + dy * 0.55 + py * bend];
  // A leaf shape: pointed at the root and the tip, so rows melt into each other.
  return {
    d: `M${n(x)} ${n(y)} Q${n(mx - px * 1.5)} ${n(my - py * 1.5)} ${n(x + dx)} ${n(y + dy)} Q${n(mx + px * 1.1)} ${n(my + py * 1.1)} ${n(x)} ${n(y)}Z`,
    shine: `M${n(x + dx * 0.2)} ${n(y + dy * 0.2)} Q${n(mx - px * 0.3)} ${n(my - py * 0.3)} ${n(x + dx * 0.85)} ${n(y + dy * 0.85)}`,
    tone: Math.abs(Math.round(wobble(i + 11, 10))) % 3,
  };
};
const hairline = (x: number) => 150 + ((x - 326) / 150) ** 2 * 26;
const crown = (x: number) => 40 + ((x - 336) / 235) ** 2 * 112;
const LOCKS = [
  // Outline
  ...Array.from({ length: 22 }, (_, i) => {
    const x = 138 + i * 18.5 + wobble(i, 6);
    const side = (x - 336) / 200;
    return lock(i, x - 6, crown(x) + 16, 34 + wobble(i + 2, 10), side * 26 - 21 + wobble(i + 4, 7), 11);
  }),
  // Clipped sides
  ...Array.from({ length: 34 }, (_, i) => {
    const y = 170 + Math.floor(i / 2) * 15;
    const inset = i % 2 ? 26 : 9;
    return lock(i + 30, 90 + inset + Math.max(0, 230 - y) * 0.4 - y * 0.012, y, 5 + wobble(i, 7), 44, 9);
  }),
  ...Array.from({ length: 34 }, (_, i) => {
    const y = 160 + Math.floor(i / 2) * 15;
    const inset = i % 2 ? 28 : 9;
    return lock(i + 70, 594 - inset - Math.max(0, 230 - y) * 0.35 - Math.max(0, y - 320) * 0.12, y, -4 + wobble(i, 7), 44, 9);
  }),
  // Rows on top, then the fringe
  ...Array.from({ length: 5 }, (_, row) =>
    Array.from({ length: 17 }, (_, i) => {
      const id = row * 19 + i;
      const x = 330 + ((i - 8) / 8) * (92 + row * 17) + wobble(id, 9);
      const rise = [0.02, 0.18, 0.34, 0.5, 0.62][row];
      const y = crown(x) + 6 + (hairline(x) - crown(x)) * rise + wobble(id + 5, 6);
      const reach = row === 4 ? hairline(x) - y + 18 + wobble(id + 2, 12) : 62 + wobble(id + 2, 9);
      return lock(id + 110, x, y, (x - 320) * 0.13 + wobble(id + 7, 16), reach, 17);
    }),
  ).flat(),
];
