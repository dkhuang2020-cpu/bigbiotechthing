import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { fetchPdbText } from "@/lib/pdbCache";

declare global {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  interface Window { $3Dmol?: any; __$3DmolLoading?: Promise<any> }
}

const CDN = "https://3Dmol.org/build/3Dmol-min.js";

function load3Dmol(): Promise<any> {
  if (typeof window === "undefined") return Promise.reject(new Error("ssr"));
  if (window.$3Dmol) return Promise.resolve(window.$3Dmol);
  if (window.__$3DmolLoading) return window.__$3DmolLoading;
  window.__$3DmolLoading = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = CDN;
    s.async = true;
    s.onload = () => resolve(window.$3Dmol);
    s.onerror = () => reject(new Error("Failed to load 3Dmol.js"));
    document.head.appendChild(s);
  });
  return window.__$3DmolLoading;
}

/**
 * 3D protein structure viewer (cartoon) with the residue at `activeIndex`
 * highlighted. `activeIndex` is a 0-based index into the chain's ordered
 * residue list — we map it to the actual PDB residue number for highlighting.
 */
export function ProteinStructure3D({
  pdbId,
  chain = "A",
  activeIndex,
}: {
  pdbId: string;
  chain?: string;
  activeIndex: number;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const viewerRef = useRef<any>(null);
  const residSeqRef = useRef<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    (async () => {
      try {
        const $3Dmol = await load3Dmol();
        const pdbText = await fetchPdbText(pdbId);
        if (cancelled || !hostRef.current) return;
        // wipe any prior viewer
        hostRef.current.innerHTML = "";
        const viewer = $3Dmol.createViewer(hostRef.current, {
          backgroundColor: "#0a0e14",
          antialias: true,
        });
        const model = viewer.addModel(pdbText, "pdb");
        viewer.setStyle({}, { cartoon: { color: "spectrum", opacity: 0.55 } });
        viewer.setStyle({ chain }, { cartoon: { color: "spectrum" } });
        // Build ordered residue list for this chain (CA atoms only)
        const atoms = model.selectedAtoms({ chain, atom: "CA" });
        const seen = new Set<number>();
        const ordered: number[] = [];
        for (const a of atoms) {
          if (!seen.has(a.resi)) { seen.add(a.resi); ordered.push(a.resi); }
        }
        residSeqRef.current = ordered;
        viewer.zoomTo({ chain });
        viewer.render();
        viewerRef.current = viewer;
        setLoading(false);
      } catch (e: any) {
        if (!cancelled) { setError(e?.message ?? "Failed to load structure"); setLoading(false); }
      }
    })();
    return () => { cancelled = true; };
  }, [pdbId, chain]);

  // Highlight active residue
  useEffect(() => {
    const viewer = viewerRef.current;
    const seq = residSeqRef.current;
    if (!viewer || !seq.length) return;
    viewer.setStyle({}, { cartoon: { color: "spectrum", opacity: 0.55 } });
    viewer.setStyle({ chain }, { cartoon: { color: "spectrum" } });
    if (activeIndex >= 0 && activeIndex < seq.length) {
      const resi = seq[activeIndex];
      viewer.setStyle({ chain, resi }, { cartoon: { color: "yellow" }, stick: { color: "yellow", radius: 0.35 } });
      viewer.addStyle({ chain, resi }, { sphere: { color: "yellow", radius: 1.4, opacity: 0.4 } });
    }
    viewer.render();
  }, [activeIndex, chain]);

  return (
    <div className="rounded-xl border border-border bg-card/60 p-4">
      <div className="flex items-center justify-between mb-2">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          Structure · PDB {pdbId} · chain {chain}
        </p>
        {activeIndex >= 0 && residSeqRef.current[activeIndex] !== undefined && (
          <p className="font-mono text-[10px] text-accent">resi {residSeqRef.current[activeIndex]}</p>
        )}
      </div>
      <div className="relative w-full" style={{ aspectRatio: "1 / 1", minHeight: 280 }}>
        <div ref={hostRef} className="absolute inset-0 rounded-lg overflow-hidden bg-background/60" />
        {loading && (
          <div className="absolute inset-0 grid place-items-center text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        )}
        {error && (
          <div className="absolute inset-0 grid place-items-center text-xs text-destructive p-4 text-center">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}
