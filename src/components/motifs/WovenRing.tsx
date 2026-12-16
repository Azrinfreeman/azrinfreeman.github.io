const strands = ['#1f7a55', '#f5b53d', '#d63a6a'].map((color, strand) => {
  const points = Array.from({ length: 241 }, (_, step) => {
    const angle = (step / 240) * Math.PI * 2;
    const radius = 92 + 5 * Math.sin(14 * angle + (strand * Math.PI * 2) / 3);
    return `${(radius * Math.cos(angle)).toFixed(2)} ${(radius * Math.sin(angle)).toFixed(2)}`;
  });
  return { color, d: `M${points.join('L')}Z` };
});

/** Three palm-leaf strands plaited into a ring, like the weave of a ketupat. */
export function WovenRing() {
  return (
    <svg className="woven-ring" viewBox="-100 -100 200 200" aria-hidden="true" fill="none" strokeLinejoin="round">
      {strands.map((strand) => (
        <path key={strand.color} d={strand.d} stroke={strand.color} strokeWidth="4.2" />
      ))}
    </svg>
  );
}
