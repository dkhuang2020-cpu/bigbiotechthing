import { useMemo } from "react";
import { getNoteForAminoAcid } from "@/lib/sonify";

const CATEGORY_COLOR: Record<string, string> = {
  "Hydrophobic": "oklch(0.78 0.16 75)",
  "Hydrophilic (polar)": "oklch(0.75 0.14 200)",
  "Hydrophilic (charged)": "oklch(0.7 0.2 25)",
  "Special": "oklch(0.78 0.18 310)",
};

/**
 * Stylized 2D backbone visualization of a protein.
 * Residues are laid out along a gently waving ribbon. The residue at
 * `activeIndex` is highlighted to mirror the currently-playing note.
 */
export function ProteinStructureViz({
  sequence,
  activeIndex,
  maxResidues = 200,
}: {
  sequence: string;
  activeIndex: number;
  maxResidues?: number;
}) {
  const residues = sequence.slice(0, maxResidues).toUpperCase().split("");

  const layout = useMemo(() => {
    const width = 360;
    const height = 280;
    const padX = 18;
    const padY = 24;
    const cols = Math.ceil(Math.sqrt(residues.length * (width / height)));
    const rows = Math.ceil(residues.length / cols);
    const cellW = (width - padX * 2) / Math.max(cols - 1, 1);
    const cellH = (height - padY * 2) / Math.max(rows - 1, 1);
    const r = Math.max(3, Math.min(cellW, cellH) * 0.38);
    return residues.map((aa, i) => {
      const row = Math.floor(i / cols);
      const colInRow = row % 2 === 0 ? i % cols : cols - 1 - (i % cols); // serpentine
      const x = padX + colInRow * cellW + Math.sin(i * 0.35) * 3;
      const y = padY + row * cellH + Math.cos(i * 0.5) * 2;
      return { aa, x, y, r };
    });
  }, [residues]);

  const active = layout[activeIndex];
  const activeNote = active ? getNoteForAminoAcid(active.aa) : undefined;

  return (
    <div className="rounded-xl border border-border bg-card/60 p-4">
      <div className="flex items-center justify-between mb-2">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          Structure · backbone
        </p>
        <p className="font-mono text-[10px] text-muted-foreground">
          {residues.length} residues
        </p>
      </div>
      <svg viewBox="0 0 360 280" className="w-full h-auto">
        <defs>
          <radialGradient id="psv-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="oklch(0.85 0.18 75)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="oklch(0.85 0.18 75)" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* backbone path */}
        <path
          d={layout.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ")}
          fill="none"
          stroke="oklch(0.4 0.02 240 / 0.5)"
          strokeWidth={1.5}
          strokeLinecap="round"
        />
        {/* residues */}
        {layout.map((p, i) => {
          const note = getNoteForAminoAcid(p.aa);
          const fill = note ? CATEGORY_COLOR[note.category] : "oklch(0.5 0 0)";
          const isActive = i === activeIndex;
          const dimmed = activeIndex >= 0 && !isActive;
          return (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={isActive ? p.r * 1.8 : p.r}
              fill={fill}
              opacity={dimmed ? 0.45 : 1}
              style={{ transition: "r 120ms ease, opacity 120ms ease" }}
            />
          );
        })}
        {/* active glow + ring */}
        {active && (
          <>
            <circle cx={active.x} cy={active.y} r={active.r * 5} fill="url(#psv-glow)" />
            <circle
              cx={active.x}
              cy={active.y}
              r={active.r * 2.2}
              fill="none"
              stroke="oklch(0.95 0.15 75)"
              strokeWidth={1.5}
            />
          </>
        )}
      </svg>
      <div className="mt-2 flex items-center justify-between text-xs">
        {active && activeNote ? (
          <>
            <span className="font-mono text-foreground">
              #{activeIndex + 1} · {activeNote.three} ({active.aa})
            </span>
            <span className="font-mono text-accent">{activeNote.noteName}</span>
          </>
        ) : (
          <span className="font-mono text-muted-foreground">Press play to follow along</span>
        )}
      </div>
    </div>
  );
}
