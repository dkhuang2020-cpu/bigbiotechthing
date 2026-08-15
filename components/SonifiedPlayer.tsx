import { Download, Gauge, Loader2, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { sonifyProtein } from "@/lib/sonify";
import { parsePdbSecondaryStructure } from "@/lib/pdbSecStruct";
import { ProteinStructure3D } from "@/components/ProteinStructure3D";
import { fetchPdbText } from "@/lib/pdbCache";
import { SequenceViz } from "@/components/SequenceViz";

export function SonifiedPlayer({
  title,
  subtitle,
  sequence,
  bpm = 140,
  maxResidues = 200,
  showStructure = false,
  pdbId,
  chain = "A",
}: {
  title: string;
  subtitle?: string;
  sequence: string;
  bpm?: number;
  maxResidues?: number;
  showStructure?: boolean;
  pdbId?: string;
  chain?: string;
}) {
  const [url, setUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const bars = Array.from({ length: 56 });

  const noteDur = 60 / bpm / 2;
  const cappedLen = Math.min(sequence.length, maxResidues);
  const activeIndex =
    playing || time > 0
      ? Math.min(cappedLen - 1, Math.max(0, Math.floor(time / noteDur)))
      : -1;

  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = playbackRate;
  }, [playbackRate]);

  useEffect(() => {
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [url]);

  // Stop playback when the tab is hidden or the component unmounts (e.g. route change).
  useEffect(() => {
    const stop = () => {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
        setPlaying(false);
      }
    };
    const onVisibility = () => {
      if (document.hidden) stop();
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", stop);
    window.addEventListener("blur", stop);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", stop);
      window.removeEventListener("blur", stop);
      stop();
    };
  }, []);

  const ensureAudio = async () => {
    if (url) return url;
    setLoading(true);
    try {
      let secStruct: ReturnType<typeof parsePdbSecondaryStructure>["secStruct"] | undefined;
      if (pdbId) {
        try {
          const pdbText = await fetchPdbText(pdbId);
          secStruct = parsePdbSecondaryStructure(pdbText, chain).secStruct;
        } catch {
          // fall back to predictor
        }
      }
      const { blob } = await sonifyProtein(sequence, { bpm, maxResidues, secStruct });
      const u = URL.createObjectURL(blob);
      setUrl(u);
      return u;
    } finally {
      setLoading(false);
    }
  };

  const togglePlay = async () => {
    const u = await ensureAudio();
    if (!audioRef.current) {
      audioRef.current = new Audio(u);
      audioRef.current.addEventListener("timeupdate", () => {
        setTime(audioRef.current?.currentTime ?? 0);
      });
      audioRef.current.addEventListener("loadedmetadata", () => {
        setDuration(audioRef.current?.duration ?? 0);
      });
      audioRef.current.addEventListener("ended", () => setPlaying(false));
      audioRef.current.playbackRate = playbackRate;
    } else {
      audioRef.current.playbackRate = playbackRate;
    }
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      await audioRef.current.play();
      setPlaying(true);
    }
  };

  const fmt = (s: number) => {
    if (!isFinite(s)) return "00:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  const card = (
    <div className="rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-glow)]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm font-medium">{title}</p>
          {subtitle && <p className="text-xs text-muted-foreground font-mono mt-0.5">{subtitle}</p>}
        </div>
        <span className="rounded-full bg-secondary px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
          Sonified
        </span>
      </div>
      <div className="flex h-20 items-center justify-between gap-[2px] rounded-lg bg-background/60 px-3 py-2">
        {bars.map((_, i) => (
          <span
            key={i}
            className={`w-1 rounded-full bg-[image:var(--grad-cyan-amber)] ${playing ? "bar-anim" : ""}`}
            style={{
              height: `${(20 + Math.abs(Math.sin(i * 0.55)) * 70).toFixed(2)}%`,
              animationDelay: `${i * 40}ms`,
            }}
          />
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <button
          onClick={togglePlay}
          disabled={loading}
          aria-label={loading ? "Generating audio" : playing ? `Pause ${title}` : `Play ${title}`}
          className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : playing ? (
            <Pause className="h-5 w-5" />
          ) : (
            <Play className="h-5 w-5 translate-x-0.5" />
          )}
        </button>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-md border border-border bg-background/60 px-1 py-0.5">
            <Gauge className="h-3 w-3 text-muted-foreground" />
            {[0.5, 1, 1.5, 2].map((r) => (
              <button
                key={r}
                onClick={() => setPlaybackRate(r)}
                className={`rounded px-1.5 py-0.5 text-[10px] font-mono font-medium transition ${
                  playbackRate === r ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {r}x
              </button>
            ))}
          </div>
          <div className="font-mono text-xs text-muted-foreground">
            {fmt(time)} / {fmt(duration)}
          </div>
        </div>
        <a
          href={url ?? undefined}
          download={url ? `${title.replace(/\s+/g, "_")}.wav` : undefined}
          onClick={async (e) => {
            if (!url) {
              e.preventDefault();
              const u = await ensureAudio();
              const a = document.createElement("a");
              a.href = u;
              a.download = `${title.replace(/\s+/g, "_")}.wav`;
              a.click();
            }
          }}
          className="flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <Download className="h-3.5 w-3.5" /> .wav
        </a>
      </div>
    </div>
  );

  if (!showStructure && !pdbId) return card;

  return (
    <div className="grid md:grid-cols-2 gap-4 items-start">
      {card}
      {pdbId ? (
        <ProteinStructure3D pdbId={pdbId} chain={chain} activeIndex={activeIndex} />
      ) : (
        <SequenceViz sequence={sequence} activeIndex={activeIndex} maxResidues={maxResidues} />
      )}
    </div>
  );
}
