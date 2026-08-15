import { useEffect, useRef } from "react";

/**
 * Immersive hero canvas:
 * - Particle field with subtle drift
 * - Mouse-reactive sine sound waves
 * - Floating musical notes
 * - DNA double-helix strand overlay (SVG, rotating)
 * - Rotating protein molecule (SVG, orbiting atoms)
 */
export function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouse = useRef({ x: 0.5, y: 0.5, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // Particles
    const N = 70;
    const particles = Array.from({ length: N }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.6 + 0.4,
      a: Math.random() * 0.6 + 0.2,
    }));

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current.x = (e.clientX - rect.left) / rect.width;
      mouse.current.y = (e.clientY - rect.top) / rect.height;
      mouse.current.active = true;
    };
    const onLeave = () => {
      mouse.current.active = false;
    };
    window.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    let t = 0;
    const draw = () => {
      t += 0.008;
      ctx.clearRect(0, 0, w, h);

      // Soft radial vignette
      const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.7);
      g.addColorStop(0, "rgba(92, 225, 230, 0.05)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Particles + connections
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180, 220, 255, ${p.a})`;
        ctx.fill();
      }
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 120 * 120) {
            const alpha = (1 - d2 / (120 * 120)) * 0.18;
            ctx.strokeStyle = `rgba(140, 210, 240, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Mouse-reactive sound waves
      const mx = mouse.current.x * w;
      const my = mouse.current.y * h;
      const amp = mouse.current.active ? 40 : 14;
      const freq = mouse.current.active ? 0.018 : 0.01;
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        const yBase = h * 0.62 + k * 22;
        for (let x = 0; x <= w; x += 6) {
          const dist = Math.abs(x - mx) / w;
          const localAmp = amp * (1 - Math.min(dist * 1.4, 1));
          const y =
            yBase +
            Math.sin(x * freq + t * 2 + k * 0.7) * localAmp +
            Math.sin(x * 0.004 + t * 0.7) * 6 -
            (mouse.current.active ? (my - h * 0.62) * 0.08 : 0);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, `rgba(92, 225, 230, ${0.05 + k * 0.04})`);
        grad.addColorStop(0.5, `rgba(244, 185, 66, ${0.18 - k * 0.04})`);
        grad.addColorStop(1, `rgba(92, 225, 230, ${0.05 + k * 0.04})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4 - k * 0.3;
        ctx.stroke();
      }

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  // DNA helix — two intertwined sinusoidal strands, rotating slowly around Y (fake 3D)
  const helixPoints = Array.from({ length: 24 });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Mesh gradient wash */}
      <div className="absolute inset-0" style={{ background: "var(--grad-hero)" }} />
      <div
        className="absolute -inset-40 opacity-30 slow-rotate"
        style={{ background: "var(--grad-mesh)", filter: "blur(80px)" }}
      />

      {/* Canvas: particles + waves */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full pointer-events-auto" />

      {/* Rotating protein molecule (right side) */}
      <div className="absolute right-[6%] top-[18%] hidden md:block">
        <div className="relative h-72 w-72 slow-rotate opacity-80">
          <svg viewBox="-100 -100 200 200" className="h-full w-full">
            <defs>
              <radialGradient id="atomCore" cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="oklch(0.95 0.05 200)" stopOpacity="1" />
                <stop offset="100%" stopColor="oklch(0.5 0.15 200)" stopOpacity="0.2" />
              </radialGradient>
              <radialGradient id="atomAmber" cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="oklch(0.95 0.08 75)" stopOpacity="1" />
                <stop offset="100%" stopColor="oklch(0.5 0.16 75)" stopOpacity="0.2" />
              </radialGradient>
            </defs>
            {Array.from({ length: 14 }).map((_, i) => {
              const a = (i / 14) * Math.PI * 2;
              const r = 68 + (i % 3) * 6;
              const x = Math.cos(a) * r;
              const y = Math.sin(a * 1.3) * r * 0.6;
              return <line key={`b${i}`} x1="0" y1="0" x2={x} y2={y} stroke="oklch(0.86 0.13 200 / 0.25)" strokeWidth="0.6" />;
            })}
            {Array.from({ length: 14 }).map((_, i) => {
              const a = (i / 14) * Math.PI * 2;
              const r = 68 + (i % 3) * 6;
              const x = Math.cos(a) * r;
              const y = Math.sin(a * 1.3) * r * 0.6;
              const amber = i % 3 === 0;
              return (
                <circle
                  key={`a${i}`}
                  cx={x}
                  cy={y}
                  r={amber ? 6 : 4.5}
                  fill={amber ? "url(#atomAmber)" : "url(#atomCore)"}
                />
              );
            })}
            <circle cx="0" cy="0" r="12" fill="url(#atomCore)" opacity="0.9" />
          </svg>
        </div>
      </div>

      {/* DNA double helix — left */}
      <div className="absolute left-[4%] top-[10%] hidden lg:block h-[80%] w-40 helix-spin opacity-60">
        <svg viewBox="0 0 100 500" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="strandA" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.86 0.13 200 / 0)" />
              <stop offset="20%" stopColor="oklch(0.86 0.13 200 / 0.9)" />
              <stop offset="80%" stopColor="oklch(0.84 0.15 75 / 0.9)" />
              <stop offset="100%" stopColor="oklch(0.84 0.15 75 / 0)" />
            </linearGradient>
          </defs>
          {helixPoints.map((_, i) => {
            const y = (i / helixPoints.length) * 500;
            const phase = (i / helixPoints.length) * Math.PI * 6;
            const x1 = 50 + Math.sin(phase) * 30;
            const x2 = 50 - Math.sin(phase) * 30;
            return (
              <g key={i}>
                <line x1={x1} y1={y} x2={x2} y2={y} stroke="oklch(0.86 0.13 200 / 0.35)" strokeWidth="1" />
                <circle cx={x1} cy={y} r="2.2" fill="oklch(0.86 0.13 200)" />
                <circle cx={x2} cy={y} r="2.2" fill="oklch(0.84 0.15 75)" />
              </g>
            );
          })}
          <path
            d={`M 50 0 ${helixPoints
              .map((_, i) => {
                const y = (i / helixPoints.length) * 500;
                const x = 50 + Math.sin((i / helixPoints.length) * Math.PI * 6) * 30;
                return `L ${x} ${y}`;
              })
              .join(" ")}`}
            stroke="url(#strandA)"
            strokeWidth="1.2"
            fill="none"
          />
          <path
            d={`M 50 0 ${helixPoints
              .map((_, i) => {
                const y = (i / helixPoints.length) * 500;
                const x = 50 - Math.sin((i / helixPoints.length) * Math.PI * 6) * 30;
                return `L ${x} ${y}`;
              })
              .join(" ")}`}
            stroke="url(#strandA)"
            strokeWidth="1.2"
            fill="none"
          />
        </svg>
      </div>

      {/* Floating musical notes drifting up, tied to "amino acids" */}
      <div className="absolute inset-0">
        {[
          { left: "18%", dx: "40px", dur: "10s", delay: "0s", note: "♪", aa: "M" },
          { left: "34%", dx: "-30px", dur: "12s", delay: "1.5s", note: "♫", aa: "V" },
          { left: "58%", dx: "20px", dur: "9s", delay: "3s", note: "♩", aa: "L" },
          { left: "72%", dx: "-45px", dur: "13s", delay: "0.8s", note: "♬", aa: "K" },
          { left: "88%", dx: "35px", dur: "11s", delay: "2.2s", note: "♪", aa: "G" },
          { left: "26%", dx: "20px", dur: "14s", delay: "4s", note: "♩", aa: "R" },
        ].map((n, i) => (
          <div
            key={i}
            className="absolute bottom-[10%] note-drift text-primary/70 font-display flex flex-col items-center gap-1"
            style={{ left: n.left, ["--dx" as string]: n.dx, ["--dur" as string]: n.dur, animationDelay: n.delay }}
          >
            <span className="text-2xl">{n.note}</span>
            <span className="font-mono text-[10px] tracking-widest text-accent/60">{n.aa}</span>
          </div>
        ))}
      </div>

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}
