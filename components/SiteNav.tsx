import { Link } from "@tanstack/react-router";
import { Activity, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const tabs = [
  { to: "/", label: "Home" },
  { to: "/library", label: "Protein Library" },
  { to: "/upload", label: "Upload Protein" },
  { to: "/compare", label: "Compare Proteins" },
  { to: "/chart", label: "Note Chart" },
  { to: "/science", label: "About the Science" },
  { to: "/study", label: "Mutation Study" },
  { to: "/memory-study", label: "Memory Study" },
  { to: "/analytics", label: "Analytics" },
  { to: "/reviews", label: "Reviews" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);

  // Close mobile menu on Escape and lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2.5 group" onClick={() => setOpen(false)}>
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[image:var(--grad-cyan-amber)] shadow-[var(--shadow-glow)]">
              <Activity className="h-5 w-5 text-background" strokeWidth={2.5} />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              Protein<span className="text-primary">Tunes</span>
            </span>
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {tabs.map((t) => (
              <Link
                key={t.to}
                to={t.to}
                activeOptions={{ exact: t.to === "/" }}
                activeProps={{ className: "bg-secondary text-foreground" }}
                inactiveProps={{ className: "text-muted-foreground hover:text-foreground hover:bg-secondary/60" }}
                className="rounded-md px-3.5 py-2 text-sm font-medium transition-colors"
              >
                {t.label}
              </Link>
            ))}
          </nav>
          <Link
            to="/upload"
            className="hidden rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90 md:inline-block"
          >
            Try it
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-md border border-border/60 bg-background/60 text-foreground md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile sheet */}
        {open && (
          <div
            id="mobile-nav"
            className="md:hidden border-t border-border/60 bg-background/95 backdrop-blur-xl"
          >
            <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
              {tabs.map((t) => (
                <Link
                  key={t.to}
                  to={t.to}
                  activeOptions={{ exact: t.to === "/" }}
                  onClick={() => setOpen(false)}
                  activeProps={{ className: "bg-secondary text-foreground" }}
                  inactiveProps={{ className: "text-muted-foreground hover:text-foreground hover:bg-secondary/60" }}
                  className="min-h-11 rounded-md px-4 py-3 text-base font-medium transition-colors"
                >
                  {t.label}
                </Link>
              ))}
              <Link
                to="/upload"
                onClick={() => setOpen(false)}
                className="mt-2 min-h-11 rounded-md bg-primary px-4 py-3 text-center text-base font-medium text-primary-foreground"
              >
                Try it
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 mt-24">
      <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex flex-col items-center md:items-start gap-1">
          <p>© {new Date().getFullYear()} ProteinTunes Lab · Sonification research initiative</p>
          <p className="text-xs text-muted-foreground/80">
            All rights reserved. Unauthorized copying, distribution, or use is prohibited.
          </p>
          <Link to="/copyright" className="text-xs text-primary hover:underline">
            Copyright & Legal
          </Link>
        </div>
        <p className="font-mono text-xs">v0.1 · prototype</p>
      </div>
    </footer>
  );
}
