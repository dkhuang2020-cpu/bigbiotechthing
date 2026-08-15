import type { SecStruct } from "@/lib/sonify";

/**
 * Parse HELIX / SHEET records from a PDB file and return per-residue
 * secondary structure aligned to the ordered CA residues of `chain`.
 *
 * This matches what 3Dmol renders (which uses the PDB's own DSSP-derived
 * HELIX/SHEET annotations), so the audio phrasing lines up exactly with
 * the cartoon shown in the 3D viewer.
 */
export function parsePdbSecondaryStructure(
  pdbText: string,
  chain: string,
): { secStruct: SecStruct[]; residues: number[] } {
  const helixSpans: Array<{ start: number; end: number }> = [];
  const sheetSpans: Array<{ start: number; end: number }> = [];
  const residues: number[] = [];
  const seen = new Set<number>();

  for (const line of pdbText.split("\n")) {
    const rec = line.slice(0, 6);
    if (rec === "HELIX ") {
      // initChainID col 20 (idx 19), initSeqNum cols 22-25 (idx 21-24)
      // endChainID  col 32 (idx 31), endSeqNum  cols 34-37 (idx 33-36)
      const initChain = line[19];
      const endChain = line[31];
      if (initChain !== chain || endChain !== chain) continue;
      const start = parseInt(line.slice(21, 25).trim(), 10);
      const end = parseInt(line.slice(33, 37).trim(), 10);
      if (Number.isFinite(start) && Number.isFinite(end)) helixSpans.push({ start, end });
    } else if (rec === "SHEET ") {
      // initChainID col 22 (idx 21), initSeqNum cols 23-26 (idx 22-25)
      // endChainID  col 33 (idx 32), endSeqNum  cols 34-37 (idx 33-36)
      const initChain = line[21];
      const endChain = line[32];
      if (initChain !== chain || endChain !== chain) continue;
      const start = parseInt(line.slice(22, 26).trim(), 10);
      const end = parseInt(line.slice(33, 37).trim(), 10);
      if (Number.isFinite(start) && Number.isFinite(end)) sheetSpans.push({ start, end });
    } else if (rec === "ATOM  " || rec === "HETATM") {
      const atomName = line.slice(12, 16).trim();
      if (atomName !== "CA") continue;
      const atomChain = line[21];
      if (atomChain !== chain) continue;
      const resi = parseInt(line.slice(22, 26).trim(), 10);
      if (!Number.isFinite(resi) || seen.has(resi)) continue;
      seen.add(resi);
      residues.push(resi);
    }
  }

  const inSpan = (r: number, spans: Array<{ start: number; end: number }>) =>
    spans.some((s) => r >= s.start && r <= s.end);

  const secStruct: SecStruct[] = residues.map((r) => {
    if (inSpan(r, helixSpans)) return "H";
    if (inSpan(r, sheetSpans)) return "E";
    return "C";
  });

  return { secStruct, residues };
}
