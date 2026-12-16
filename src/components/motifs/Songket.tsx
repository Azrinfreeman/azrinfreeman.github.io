import { useId } from 'react';

/** Gold-thread diamond lattice from songket cloth, laid faintly over the dusk sections. */
export function Songket() {
  const id = useId();
  return (
    <svg className="songket" aria-hidden="true">
      <defs>
        <pattern id={id} width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeLinejoin="round">
            <path d="M28 2L54 28L28 54L2 28Z" strokeWidth="1.2" />
            <path d="M28 12L44 28L28 44L12 28Z" strokeWidth="1" strokeDasharray="3 3" />
          </g>
          <g fill="currentColor">
            <path d="M28 21L35 28L28 35L21 28Z" />
            <path d="M0-5L5 0L0 5L-5 0ZM56-5L61 0L56 5L51 0ZM0 51L5 56L0 61L-5 56ZM56 51L61 56L56 61L51 56Z" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
