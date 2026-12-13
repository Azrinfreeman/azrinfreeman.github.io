import { useId, type CSSProperties } from 'react';
import type { SkyMode } from '../hooks/useTheme';

interface YardHorizonProps {
  closing?: boolean;
  sky?: SkyMode;
  paused?: boolean;
  ambienceKey?: number;
  litHouses?: [boolean, boolean];
  wauActive?: boolean;
}

const FIREFLIES = [
  { cx: 196, cy: 162, r: 1.8, delay: '0s', duration: '6.5s' },
  { cx: 318, cy: 174, r: 1.5, delay: '0.8s', duration: '7.5s' },
  { cx: 525, cy: 158, r: 1.7, delay: '0.4s', duration: '8.2s' },
  { cx: 742, cy: 166, r: 1.6, delay: '1.1s', duration: '6.8s' },
  { cx: 990, cy: 170, r: 1.8, delay: '0.5s', duration: '8.8s' },
];

function houseWindowStyle(isLit: boolean | undefined, isDay: boolean): CSSProperties | undefined {
  if (isLit === undefined) {
    return undefined;
  }
  if (!isLit) {
    return { '--windows': 'var(--windows-off)' } as CSSProperties;
  }
  if (isDay) {
    return { '--windows': '#fff2be' } as CSSProperties;
  }
  return undefined;
}

export function YardHorizon({
  closing = false,
  sky,
  paused = false,
  ambienceKey = 0,
  litHouses,
  wauActive = false,
}: YardHorizonProps) {
  const palm = useId();
  const home = useId();
  const showMoon = closing || sky === 'night';
  const showFireflies = closing || sky === 'petang' || sky === 'night';
  const isDay = !closing && sky === 'day';
  const animateScene = ambienceKey > 0;

  return (
    <svg
      className="yard-art"
      viewBox="0 0 1440 228"
      preserveAspectRatio="none"
      aria-hidden="true"
      data-paused={paused}
      data-animate={animateScene}
    >
      <defs>
        <g id={palm}>
          <path d="M0 0Q-7-68 24-134Q0-69 12 0Z"/>
          <path d="M23-129Q-14-164-44-114L-21-126L-20-133L-18-128L-6-130L-4-134L-3-129Z
        M23-132Q-10-134-20-84L-5-103L-4-110L-2-107L13-121Z
        M22-130Q29-174 74-155L56-153L51-156L52-152L39-146Z
        M22-130Q47-152 82-116L57-127L52-133L53-128L38-131Z
        M21-132Q50-131 53-88L40-107L40-113L37-110Z
        M21-130Q-7-148 1-171L11-158L11-152L15-154Z"/>
        </g>
        <g id={home}>
          <path d="M14 50H148V91H14ZM20 90H25V111H20ZM76 90H81V112H76ZM140 90H145V108H140Z" />
          <path d="M-5 56L42 7L39 0L50 7H138L174 56L153 53H11Z" />
          <path fill="var(--near-hill)" d="M9 52L45 15L80 52ZM21 97H140V99H21Z" />
          <path d="M35 42L45 29L55 42Z" />
          <path className="house-light" d="M28 64H41V83H28ZM48 64H61V83H48ZM99 64H110V81H99ZM121 64H132V81H121Z" />
          <path d="M26 70H64V72H26ZM96 70H134V72H96Z" />
          <path fill="none" stroke="currentColor" strokeWidth="3" d="M2 116L20 89M15 116L33 89M9 105H23M13 99H27" />
        </g>
      </defs>
      {showMoon ? (
        <g fill="#f4db9d">
          <path d="M382 40a26 26 0 1 0 22 38a28 28 0 0 1-22-38Z" />
          <circle cx="315" cy="46" r="1.6" />
          <circle cx="446" cy="28" r="1.3" />
          <circle cx="467" cy="55" r="1.8" />
        </g>
      ) : (
        <g className="daystar">
          <circle cx="377" cy="78" r="65" fill="var(--sun-halo, #ffbe69)" opacity=".07" />
          <circle cx="377" cy="78" r="49" fill="var(--sun-halo, #ffbe69)" opacity=".11" />
          <circle cx="377" cy="78" r="35" fill="var(--sun-core, #ffca80)" />
        </g>
      )}
      <path fill="var(--far-hill)" d="M0 89L97 125L169 86L208 97L249 80L355 123L412 109L445 87L464 91L516 62L571 82L590 78L731 149L838 134L920 158L1031 129L1076 135L1196 104L1223 112L1313 78L1440 133V228H0Z" />
      <path fill="var(--near-hill)" d="M0 140L130 118L214 139L268 120L360 151L424 134L498 105L536 109L680 152L739 149L835 169L1001 148L1097 159L1200 132L1260 141L1350 112L1440 101V228H0Z" />
      <path fill="var(--water)" d="M0 169H1440V228H0Z" />
      <path
        key={`glint-${ambienceKey}`}
        className={animateScene ? 'river-glint is-shimmering' : 'river-glint'}
        stroke="var(--glint)"
        strokeWidth="2"
        d="M341 174H419M363 180H396M327 186H381M385 186H411M345 191H425M391 198H440M365 203H393M334 210H407M356 216H426M373 223H407"
      />
      <g fill="currentColor">
        <g transform="translate(64 189) scale(-.96 .96)">
          <use
            key={`palm0-${ambienceKey}`}
            href={`#${palm}`}
            className={animateScene ? 'palm-sway' : undefined}
          />
        </g>
        <use href={`#${palm}`} transform="translate(84 188) scale(.62)" />
        <use
          href={`#${home}`}
          transform="translate(112 90) scale(.91)"
          style={houseWindowStyle(litHouses?.[0], isDay)}
        />
        <g transform="translate(270 183) scale(.55)">
          <use
            key={`palm1-${ambienceKey}`}
            href={`#${palm}`}
            className={animateScene ? 'palm-sway palm-sway--offset' : undefined}
          />
        </g>
        <use href={`#${palm}`} transform="translate(282 182) scale(.35)" />
        <use href={`#${palm}`} transform="translate(547 174) scale(-.43 .43)" />
        <use href={`#${palm}`} transform="translate(562 174) scale(.31)" />
        <use
          href={`#${home}`}
          transform="translate(582 131) scale(.41)"
          style={houseWindowStyle(litHouses?.[1], isDay)}
        />
        <use href={`#${palm}`} transform="translate(1369 183) scale(.62)" />
        <use href={`#${palm}`} transform="translate(1356 184) scale(-.4 .4)" />
        <path d="M0 163Q65 188 119 182Q158 177 203 191L321 197L201 202L246 207L131 210L170 216L341 228H0ZM470 175L578 165L721 174L850 169L1076 179L1260 164L1440 179V228H720L862 214L1144 208L911 199L994 190L695 188L769 182Z" />
        <path d="M222 44q10-3 16 5q2-11 16-12q-12 5-15 17Z M267 26q8-2 11 4q4-8 12-7q-8 3-11 12Z M286 55q6-2 10 3q2-6 10-7l-10 11Z" />
      </g>
      {wauActive && (
        <g className="wau-bulan">
          <path
            d="M0 -11 C5 -6 10 -2 12 2 C8 5 3 5 0 11 C-3 5 -8 5 -12 2 C-10 -2 -5 -6 0 -11 Z M-8 11 C-3 14 3 14 8 11"
            fill="var(--lamp, #ecc27b)"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </g>
      )}
      {animateScene && showFireflies && (
        <g key={`fireflies-${ambienceKey}`} className="fireflies">
          {FIREFLIES.map((dot, index) => (
            <circle
              key={index}
              className="firefly"
              cx={dot.cx}
              cy={dot.cy}
              r={dot.r}
              style={{
                animationDelay: dot.delay,
                animationDuration: dot.duration,
              }}
            />
          ))}
        </g>
      )}
    </svg>
  );
}
