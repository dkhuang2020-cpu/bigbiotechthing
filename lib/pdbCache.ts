// Simple client-side cache for PDB text so the SonifiedPlayer and
// ProteinStructure3D don't re-download the same structure on repeat plays
// or when both mount for the same protein.
const inflight = new Map<string, Promise<string>>();
const cache = new Map<string, string>();

export function fetchPdbText(pdbId: string): Promise<string> {
  const key = pdbId.toUpperCase();
  const hit = cache.get(key);
  if (hit) return Promise.resolve(hit);
  const pending = inflight.get(key);
  if (pending) return pending;
  const p = fetch(`https://files.rcsb.org/download/${key}.pdb`)
    .then((r) => {
      if (!r.ok) throw new Error(`PDB ${key} fetch failed`);
      return r.text();
    })
    .then((text) => {
      cache.set(key, text);
      inflight.delete(key);
      return text;
    })
    .catch((err) => {
      inflight.delete(key);
      throw err;
    });
  inflight.set(key, p);
  return p;
}
