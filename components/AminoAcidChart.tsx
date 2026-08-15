import { useRef, useState, useEffect } from "react";
import { Play, Pause } from "lucide-react";
import { AA_NOTE_MAP, midiToFreq, type AminoAcidNote } from "@/lib/sonify";

const CATEGORY_STYLE: Record<AminoAcidNote["category"], string> = {
  "Hydrophilic (charged)": "bg-sky-500/15 text-sky-300 border-sky-500/30",
  "Hydrophilic (polar)":   "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  "Special":               "bg-amber-500/15 text-amber-300 border-amber-500/30",
  "Hydrophobic":           "bg-rose-500/15 text-rose-300 border-rose-500/30",
};

export function AminoAcidChart() {
  const ctxRef = useRef<AudioContext | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const indexRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isPausedRef = useRef(false);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const playNote = async (midi: number) => {
    if (!ctxRef.current) {
      const C = (window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext);
      ctxRef.current = new C();
    }
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") await ctx.resume();
    const t = ctx.currentTime + 0.02;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = midiToFreq(midi);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.35, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.75);
  };

  const playScale = () => {
    if (isPlaying) {
      isPausedRef.current = true;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setIsPlaying(false);
      return;
    }

    isPausedRef.current = false;
    setIsPlaying(true);

    const step = () => {
      if (isPausedRef.current) return;
      if (indexRef.current >= AA_NOTE_MAP.length) {
        indexRef.current = 0;
        setIsPlaying(false);
        return;
      }
      playNote(AA_NOTE_MAP[indexRef.current].midi);
      indexRef.current += 1;
      timeoutRef.current = setTimeout(step, 180);
    };

    step();
  };

  const categories: AminoAcidNote["category"][] = [
    "Hydrophilic (charged)",
    "Hydrophilic (polar)",
    "Special",
    "Hydrophobic",
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <span key={c} className={`rounded-full border px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider ${CATEGORY_STYLE[c]}`}>
              {c}
            </span>
          ))}
        </div>
        <button
          onClick={playScale}
          className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="h-4 w-4" />
          )}
          {isPlaying ? "Pause scale" : "Play full scale (C2 → G6)"}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {AA_NOTE_MAP.map((aa, i) => (
          <button
            key={aa.code}
            onClick={() => playNote(aa.midi)}
            className={`group relative rounded-xl border bg-card p-4 text-left transition hover:scale-[1.02] hover:shadow-[var(--shadow-glow)] ${CATEGORY_STYLE[aa.category].split(" ").filter((c) => c.startsWith("border")).join(" ")}`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-display text-3xl font-semibold leading-none">{aa.code}</p>
                <p className="mt-1 text-xs text-muted-foreground">{aa.three} · {aa.name}</p>
              </div>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-secondary text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground transition">
                <Play className="h-3.5 w-3.5 translate-x-px" />
              </span>
            </div>
            <div className="mt-4 flex items-end justify-between">
              <div>
                <p className="font-mono text-lg font-semibold text-foreground">{aa.noteName}</p>
                <p className="font-mono text-[10px] text-muted-foreground">
                  MIDI {aa.midi} · {midiToFreq(aa.midi).toFixed(1)} Hz
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-[10px] text-muted-foreground">hydro</p>
                <p className="font-mono text-xs text-foreground">{aa.hydrophobicity > 0 ? "+" : ""}{aa.hydrophobicity.toFixed(1)}</p>
              </div>
            </div>
            <div className="absolute left-3 top-3 font-mono text-[10px] text-muted-foreground/70">#{i + 1}</div>
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-card/60 p-5 text-sm text-muted-foreground">
        <p>
          <span className="text-foreground font-medium">How to read this:</span> amino acids are ordered
          left-to-right (and low-to-high in pitch) by Kyte-Doolittle hydrophobicity. Adjacent residues
          are spaced a <span className="text-foreground">minor third (3 semitones)</span> apart, spanning ~5 octaves from
          <span className="font-mono text-foreground"> C2</span> (Arginine) to
          <span className="font-mono text-foreground"> G6</span> (Isoleucine) — so each amino acid sounds distinctly
          different. A rising melodic line means the local sequence is becoming more hydrophobic — useful for spotting
          transmembrane helices, hydrophobic cores, or charged surface loops.
          melodic line means the local sequence is becoming more hydrophobic — useful for spotting
          transmembrane helices, hydrophobic cores, or charged surface loops.
        </p>
      </div>
    </div>
  );
}
