import { Pause, Play, SkipBack, SkipForward, Download } from "lucide-react";
import { useState } from "react";

export function AudioPlayer({ title, subtitle }: { title: string; subtitle?: string }) {
  const [playing, setPlaying] = useState(false);
  const bars = Array.from({ length: 56 });
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-glow)]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm font-medium">{title}</p>
          {subtitle && <p className="text-xs text-muted-foreground font-mono mt-0.5">{subtitle}</p>}
        </div>
        <span className="rounded-full bg-secondary px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
          Audio · placeholder
        </span>
      </div>
      <div className="flex h-20 items-center justify-between gap-[2px] rounded-lg bg-background/60 px-3 py-2">
        {bars.map((_, i) => (
          <span
            key={i}
            className={`w-1 rounded-full bg-[image:var(--grad-cyan-amber)] ${playing ? "bar-anim" : ""}`}
            style={{
              height: `${20 + Math.abs(Math.sin(i * 0.55)) * 70}%`,
              animationDelay: `${i * 40}ms`,
            }}
          />
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button className="grid h-9 w-9 place-items-center rounded-md text-muted-foreground hover:bg-secondary">
            <SkipBack className="h-4 w-4" />
          </button>
          <button
            onClick={() => setPlaying((p) => !p)}
            className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground hover:opacity-90"
          >
            {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 translate-x-0.5" />}
          </button>
          <button className="grid h-9 w-9 place-items-center rounded-md text-muted-foreground hover:bg-secondary">
            <SkipForward className="h-4 w-4" />
          </button>
        </div>
        <div className="font-mono text-xs text-muted-foreground">00:12 / 02:48</div>
        <button className="flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground">
          <Download className="h-3.5 w-3.5" /> .wav
        </button>
      </div>
    </div>
  );
}
