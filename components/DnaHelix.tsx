/**
 * Animated DNA double-helix SVG. Pure CSS animation — no JS.
 * Each base-pair rung is rendered as two circles + a connecting line,
 * positioned along two sine-wave strands that scroll downward.
 */
export function DnaHelix({ className = "" }: { className?: string }) {
  const RUNGS = 22;
  const HEIGHT = 480;
  const WIDTH = 220;
  const AMP = 70; // helix amplitude
  const CYCLES = 2.4;

  const rungs = Array.from({ length: RUNGS }, (_, i) => {
    const t = i / (RUNGS - 1);
    const y = t * HEIGHT;
    const phase = t * Math.PI * 2 * CYCLES;
    const x1 = WIDTH / 2 + Math.sin(phase) * AMP;
    const x2 = WIDTH / 2 - Math.sin(phase) * AMP;
    const depth = (Math.cos(phase) + 1) / 2; // 0..1
    return { y, x1, x2, depth, i };
  });

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className={className}
      role="img"
      aria-label="Animated DNA double helix"
    >
      <defs>
        <linearGradient id="strandA" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.82 0.14 210)" />
          <stop offset="100%" stopColor="oklch(0.82 0.16 75)" />
        </linearGradient>
        <linearGradient id="strandB" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.82 0.16 75)" />
          <stop offset="100%" stopColor="oklch(0.82 0.14 210)" />
        </linearGradient>
      </defs>
      <g className="dna-rotate" style={{ transformOrigin: "center", transformBox: "fill-box" }}>
        {/* strands as polylines */}
        <polyline
          fill="none"
          stroke="url(#strandA)"
          strokeWidth="3"
          strokeLinecap="round"
          points={rungs.map((r) => `${r.x1},${r.y}`).join(" ")}
        />
        <polyline
          fill="none"
          stroke="url(#strandB)"
          strokeWidth="3"
          strokeLinecap="round"
          points={rungs.map((r) => `${r.x2},${r.y}`).join(" ")}
        />
        {rungs.map((r) => (
          <g key={r.i} opacity={0.35 + r.depth * 0.6}>
            <line
              x1={r.x1}
              y1={r.y}
              x2={r.x2}
              y2={r.y}
              stroke="oklch(0.82 0.14 210 / 0.45)"
              strokeWidth="1.2"
            />
            <circle cx={r.x1} cy={r.y} r={4} fill="oklch(0.82 0.14 210)" />
            <circle cx={r.x2} cy={r.y} r={4} fill="oklch(0.82 0.16 75)" />
          </g>
        ))}
      </g>
    </svg>
  );
}
