import { getNoteForAminoAcid } from "@/lib/sonify";

/**
 * Periodic-table style grid of all 20 amino acids, color-coded by chemical
 * class. Each tile pulses on hover and shows the note it maps to.
 */
const CLASSES: Record<string, { label: string; color: string }> = {
  A: { label: "hydrophobic", color: "oklch(0.7 0.13 210)" },
  V: { label: "hydrophobic", color: "oklch(0.7 0.13 210)" },
  L: { label: "hydrophobic", color: "oklch(0.7 0.13 210)" },
  I: { label: "hydrophobic", color: "oklch(0.7 0.13 210)" },
  M: { label: "hydrophobic", color: "oklch(0.7 0.13 210)" },
  F: { label: "aromatic", color: "oklch(0.7 0.15 320)" },
  W: { label: "aromatic", color: "oklch(0.7 0.15 320)" },
  Y: { label: "aromatic", color: "oklch(0.7 0.15 320)" },
  P: { label: "special", color: "oklch(0.72 0.12 140)" },
  G: { label: "special", color: "oklch(0.72 0.12 140)" },
  C: { label: "special", color: "oklch(0.72 0.12 140)" },
  S: { label: "polar", color: "oklch(0.78 0.13 75)" },
  T: { label: "polar", color: "oklch(0.78 0.13 75)" },
  N: { label: "polar", color: "oklch(0.78 0.13 75)" },
  Q: { label: "polar", color: "oklch(0.78 0.13 75)" },
  K: { label: "basic", color: "oklch(0.7 0.18 30)" },
  R: { label: "basic", color: "oklch(0.7 0.18 30)" },
  H: { label: "basic", color: "oklch(0.7 0.18 30)" },
  D: { label: "acidic", color: "oklch(0.7 0.18 0)" },
  E: { label: "acidic", color: "oklch(0.7 0.18 0)" },
};

const ORDER = "AVLIMFWYPGCSTNQKRHDE".split("");

export function AminoAcidGrid() {
  return (
    <div>
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
        {ORDER.map((aa, idx) => {
          const note = getNoteForAminoAcid(aa)?.noteName;
          const cls = CLASSES[aa];
          return (
            <div
              key={aa}
              className="group relative rounded-lg border border-border bg-card p-2 text-center transition-all hover:scale-110 hover:z-10 hover:shadow-[var(--shadow-glow)] animate-fade-in"
              style={{
                animationDelay: `${idx * 30}ms`,
                animationFillMode: "both",
              }}
            >
              <div
                className="absolute inset-0 rounded-lg opacity-20 group-hover:opacity-40 transition-opacity"
                style={{ background: cls?.color }}
              />
              <div className="relative">
                <div className="font-display text-xl font-semibold">{aa}</div>
                <div className="font-mono text-[10px] text-muted-foreground">
                  {note ?? "—"}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
        {[
          ["hydrophobic", "oklch(0.7 0.13 210)"],
          ["aromatic", "oklch(0.7 0.15 320)"],
          ["polar", "oklch(0.78 0.13 75)"],
          ["basic", "oklch(0.7 0.18 30)"],
          ["acidic", "oklch(0.7 0.18 0)"],
          ["special", "oklch(0.72 0.12 140)"],
        ].map(([label, color]) => (
          <span key={label} className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: color }}
            />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
