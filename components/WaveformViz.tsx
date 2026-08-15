/**
 * Animated equalizer bars — pure CSS staggered animation.
 * Use as a decorative "audio is alive" element.
 */
export function WaveformViz({
  bars = 48,
  className = "",
}: {
  bars?: number;
  className?: string;
}) {
  return (
    <div
      className={`flex items-end gap-[3px] h-24 ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: bars }).map((_, i) => {
        // pseudo-random but deterministic heights
        const h = 30 + ((i * 53) % 70);
        const delay = (i * 0.06).toFixed(2);
        const duration = (0.9 + ((i * 17) % 40) / 100).toFixed(2);
        return (
          <span
            key={i}
            className="flex-1 rounded-sm bar-anim"
            style={{
              height: `${h}%`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              background:
                i % 7 === 0
                  ? "var(--grad-cyan-amber)"
                  : "oklch(0.82 0.14 210 / 0.65)",
            }}
          />
        );
      })}
    </div>
  );
}
