import { getNoteForAminoAcid } from "@/lib/sonify";

const CATEGORY_COLOR: Record<string, string> = {
  "Hydrophobic": "oklch(0.78 0.16 75)",
  "Hydrophilic (polar)": "oklch(0.75 0.14 200)",
  "Hydrophilic (charged)": "oklch(0.7 0.2 25)",
  "Special": "oklch(0.78 0.18 310)",
};

/** Linear amino-acid sequence viewer with active residue highlighted. */
export function SequenceViz({
  sequence,
  activeIndex,
  maxResidues = 600,
}: {
  sequence: string;
  activeIndex: number;
  maxResidues?: number;
}) {
  const residues = sequence.slice(0, maxResidues).toUpperCase().split("");
  const active = activeIndex >= 0 ? getNoteForAminoAcid(residues[activeIndex] ?? "") : undefined;

  return (
    <div className="rounded-xl border border-border bg-card/60 p-4">
      <div className="flex items-center justify-between mb-2">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          Sequence
        </p>
        <p className="font-mono text-[10px] text-muted-foreground">{residues.length} residues</p>
      </div>
      <div className="flex flex-wrap gap-[3px] font-mono text-[11px] leading-none max-h-72 overflow-y-auto">
        {residues.map((aa, i) => {
          const note = getNoteForAminoAcid(aa);
          const color = note ? CATEGORY_COLOR[note.category] : "oklch(0.5 0 0)";
          const isActive = i === activeIndex;
          return (
            <span
              key={i}
              title={`#${i + 1} ${aa}`}
              className="grid place-items-center rounded-sm"
              style={{
                width: 16,
                height: 18,
                background: isActive ? color : "transparent",
                color: isActive ? "#0a0e14" : color,
                border: `1px solid ${color}`,
                opacity: activeIndex >= 0 && !isActive ? 0.4 : 1,
                transform: isActive ? "scale(1.25)" : "none",
                transition: "transform 100ms ease, opacity 120ms",
              }}
            >
              {aa}
            </span>
          );
        })}
      </div>
      <div className="mt-2 text-xs">
        {active ? (
          <span className="font-mono">
            #{activeIndex + 1} · {active.three} ({residues[activeIndex]}){" "}
            <span className="text-accent">{active.noteName}</span>
          </span>
        ) : (
          <span className="font-mono text-muted-foreground">Press play to follow along</span>
        )}
      </div>
    </div>
  );
}
