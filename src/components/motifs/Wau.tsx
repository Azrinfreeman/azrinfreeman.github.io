// Same wau bulan as the kite in src/scene/wau.ts, in that file's coordinates.
const half = [
  ['M17 49 Q150 86 207 225 Q126 174 44 189Z', '#0b5857', 6],
  ['M48 87 Q164 107 143 178 Q67 187 48 87Z', '#df5028', 6],
  ['M52 92 Q84 153 137 169 Q86 116 52 92Z', '#fff0ba', 3],
  ['M12 398 Q105 397 139 366 Q90 440 12 463Z', '#b6292b', 6],
] as const;

function Sail() {
  return (
    <>
      {half.map(([d, fill, width]) => <path key={d} d={d} fill={fill} strokeWidth={width} />)}
    </>
  );
}

export function Wau() {
  return (
    <svg viewBox="-256 0 512 512" aria-hidden="true" stroke="#ffdc79" strokeLinejoin="round">
      <path d="M0 12 Q188 49 247 266 Q0 167 -247 266 Q-188 49 0 12Z" fill="#ae2432" strokeWidth="10" />
      <path d="M0 174 Q66 235 48 370 Q124 384 181 304 Q146 456 0 495 Q-146 456 -181 304 Q-124 384 -48 370 Q-66 235 0 174Z" fill="#103b48" strokeWidth="9" />
      <Sail />
      <g transform="scale(-1 1)"><Sail /></g>
      <path d="M0 36 L6 472 L-6 472Z" fill="#e89d3c" strokeWidth="2" />
      <path d="M0 119 L61 201 L0 311 L-61 201Z" fill="#d23d26" strokeWidth="8" />
      <path d="M0 154 L30 201 L0 267 L-30 201Z" fill="#fff2bb" strokeWidth="6" />
    </svg>
  );
}
