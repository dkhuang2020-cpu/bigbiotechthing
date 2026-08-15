// Codon → amino acid (single-letter). '*' = stop codon.
const CODON_TABLE: Record<string, string> = {
  TTT: "F", TTC: "F", TTA: "L", TTG: "L",
  CTT: "L", CTC: "L", CTA: "L", CTG: "L",
  ATT: "I", ATC: "I", ATA: "I", ATG: "M",
  GTT: "V", GTC: "V", GTA: "V", GTG: "V",
  TCT: "S", TCC: "S", TCA: "S", TCG: "S",
  CCT: "P", CCC: "P", CCA: "P", CCG: "P",
  ACT: "T", ACC: "T", ACA: "T", ACG: "T",
  GCT: "A", GCC: "A", GCA: "A", GCG: "A",
  TAT: "Y", TAC: "Y", TAA: "*", TAG: "*",
  CAT: "H", CAC: "H", CAA: "Q", CAG: "Q",
  AAT: "N", AAC: "N", AAA: "K", AAG: "K",
  GAT: "D", GAC: "D", GAA: "E", GAG: "E",
  TGT: "C", TGC: "C", TGA: "*", TGG: "W",
  CGT: "R", CGC: "R", CGA: "R", CGG: "R",
  AGT: "S", AGC: "S", AGA: "R", AGG: "R",
  GGT: "G", GGC: "G", GGA: "G", GGG: "G",
};

const AMINO_ACIDS = "ACDEFGHIKLMNPQRSTVWY";

export type InputMode = "dna" | "protein";

export function cleanSequence(raw: string): string {
  // Strip FASTA headers, whitespace, numbers
  return raw
    .split("\n")
    .filter((l) => !l.trim().startsWith(">"))
    .join("")
    .replace(/[^A-Za-z]/g, "")
    .toUpperCase();
}

export function translateDNA(dna: string): { protein: string; stops: number } {
  const seq = dna.replace(/U/g, "T"); // accept RNA too
  let protein = "";
  let stops = 0;
  for (let i = 0; i + 3 <= seq.length; i += 3) {
    const codon = seq.slice(i, i + 3);
    const aa = CODON_TABLE[codon];
    if (!aa) continue;
    if (aa === "*") {
      stops++;
      continue;
    }
    protein += aa;
  }
  return { protein, stops };
}

export function validateProtein(seq: string): { valid: string; invalid: number } {
  let valid = "";
  let invalid = 0;
  for (const c of seq) {
    if (AMINO_ACIDS.includes(c)) valid += c;
    else invalid++;
  }
  return { valid, invalid };
}

// ---------------------------------------------------------------------------
// Fixed amino-acid → musical note mapping.
//
// All 20 standard amino acids are spaced a MINOR THIRD (3 semitones) apart,
// starting at C2 (MIDI 36) and ending at G6 (MIDI 93) — a ~5 octave range.
// Wider spacing makes each residue clearly distinguishable by ear. The
// ordering is by Kyte-Doolittle hydrophobicity, so the most hydrophilic
// residue (Arginine) is the lowest pitch and the most hydrophobic
// (Isoleucine) is the highest. Pitch carries biochemical meaning: rising
// melody = more hydrophobic stretch.
//
// This mapping is the single source of truth used by the sonifier and by the
// /chart documentation page.
// ---------------------------------------------------------------------------

export type AminoAcidNote = {
  code: string;       // single-letter code
  name: string;       // full name
  three: string;      // three-letter code
  category: "Hydrophilic (charged)" | "Hydrophilic (polar)" | "Special" | "Hydrophobic";
  hydrophobicity: number; // Kyte-Doolittle
  midi: number;
  noteName: string;   // e.g. "C3", "F#4"
};

const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
function midiToNoteName(m: number): string {
  return `${NOTE_NAMES[m % 12]}${Math.floor(m / 12) - 1}`;
}

const AA_ORDERED_BY_HYDROPHOBICITY: Omit<AminoAcidNote, "midi" | "noteName">[] = [
  { code: "R", name: "Arginine",      three: "Arg", category: "Hydrophilic (charged)", hydrophobicity: -4.5 },
  { code: "K", name: "Lysine",        three: "Lys", category: "Hydrophilic (charged)", hydrophobicity: -3.9 },
  { code: "N", name: "Asparagine",    three: "Asn", category: "Hydrophilic (polar)",   hydrophobicity: -3.5 },
  { code: "D", name: "Aspartate",     three: "Asp", category: "Hydrophilic (charged)", hydrophobicity: -3.5 },
  { code: "Q", name: "Glutamine",     three: "Gln", category: "Hydrophilic (polar)",   hydrophobicity: -3.5 },
  { code: "E", name: "Glutamate",     three: "Glu", category: "Hydrophilic (charged)", hydrophobicity: -3.5 },
  { code: "H", name: "Histidine",     three: "His", category: "Hydrophilic (charged)", hydrophobicity: -3.2 },
  { code: "P", name: "Proline",       three: "Pro", category: "Special",               hydrophobicity: -1.6 },
  { code: "Y", name: "Tyrosine",      three: "Tyr", category: "Hydrophilic (polar)",   hydrophobicity: -1.3 },
  { code: "W", name: "Tryptophan",    three: "Trp", category: "Hydrophobic",           hydrophobicity: -0.9 },
  { code: "S", name: "Serine",        three: "Ser", category: "Hydrophilic (polar)",   hydrophobicity: -0.8 },
  { code: "T", name: "Threonine",     three: "Thr", category: "Hydrophilic (polar)",   hydrophobicity: -0.7 },
  { code: "G", name: "Glycine",       three: "Gly", category: "Special",               hydrophobicity: -0.4 },
  { code: "A", name: "Alanine",       three: "Ala", category: "Hydrophobic",           hydrophobicity:  1.8 },
  { code: "M", name: "Methionine",    three: "Met", category: "Hydrophobic",           hydrophobicity:  1.9 },
  { code: "C", name: "Cysteine",      three: "Cys", category: "Special",               hydrophobicity:  2.5 },
  { code: "F", name: "Phenylalanine", three: "Phe", category: "Hydrophobic",           hydrophobicity:  2.8 },
  { code: "L", name: "Leucine",       three: "Leu", category: "Hydrophobic",           hydrophobicity:  3.8 },
  { code: "V", name: "Valine",        three: "Val", category: "Hydrophobic",           hydrophobicity:  4.2 },
  { code: "I", name: "Isoleucine",    three: "Ile", category: "Hydrophobic",           hydrophobicity:  4.5 },
];

const BASE_MIDI = 36; // C2
const STEP_SEMITONES = 3; // minor third between adjacent amino acids

export const AA_NOTE_MAP: AminoAcidNote[] = AA_ORDERED_BY_HYDROPHOBICITY.map((aa, i) => {
  const midi = BASE_MIDI + i * STEP_SEMITONES; // C2 → G6, spaced by minor thirds
  return { ...aa, midi, noteName: midiToNoteName(midi) };
});

const AA_LOOKUP: Record<string, AminoAcidNote> = Object.fromEntries(
  AA_NOTE_MAP.map((a) => [a.code, a]),
);

export function getNoteForAminoAcid(code: string): AminoAcidNote | undefined {
  return AA_LOOKUP[code.toUpperCase()];
}

function aaToMidi(aa: string): number {
  return AA_LOOKUP[aa]?.midi ?? BASE_MIDI;
}

export function midiToFreq(m: number): number {
  return 440 * Math.pow(2, (m - 69) / 12);
}

// ---------------------------------------------------------------------------
// Lightweight Chou-Fasman-style secondary structure prediction.
// Returns a per-residue array of 'H' (alpha helix), 'E' (beta sheet), or 'C' (coil).
// Not publication-grade — good enough to drive expressive audio phrasing.
// ---------------------------------------------------------------------------

const P_ALPHA: Record<string, number> = {
  A: 1.42, R: 0.98, N: 0.67, D: 1.01, C: 0.70, E: 1.51, Q: 1.11, G: 0.57,
  H: 1.00, I: 1.08, L: 1.21, K: 1.16, M: 1.45, F: 1.13, P: 0.57, S: 0.77,
  T: 0.83, W: 1.08, Y: 0.69, V: 1.06,
};
const P_BETA: Record<string, number> = {
  A: 0.83, R: 0.93, N: 0.89, D: 0.54, C: 1.19, E: 0.37, Q: 1.10, G: 0.75,
  H: 0.87, I: 1.60, L: 1.30, K: 0.74, M: 1.05, F: 1.38, P: 0.55, S: 0.75,
  T: 1.19, W: 1.37, Y: 1.47, V: 1.70,
};

export type SecStruct = "H" | "E" | "C";

export function predictSecondaryStructure(protein: string): SecStruct[] {
  const n = protein.length;
  const out: SecStruct[] = new Array(n).fill("C");
  if (n < 6) return out;
  const win = 6;
  const half = Math.floor(win / 2);
  const hScore = new Array(n).fill(0);
  const eScore = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    let hs = 0, es = 0, cnt = 0;
    for (let j = Math.max(0, i - half); j < Math.min(n, i + half); j++) {
      hs += P_ALPHA[protein[j]] ?? 1;
      es += P_BETA[protein[j]] ?? 1;
      cnt++;
    }
    hScore[i] = hs / cnt;
    eScore[i] = es / cnt;
  }
  for (let i = 0; i < n; i++) {
    if (hScore[i] > 1.03 && hScore[i] >= eScore[i]) out[i] = "H";
    else if (eScore[i] > 1.05 && eScore[i] > hScore[i]) out[i] = "E";
  }
  // Enforce min run length of 4 (H) and 3 (E); shorter runs → coil.
  const enforce = (label: SecStruct, minLen: number) => {
    let i = 0;
    while (i < n) {
      if (out[i] === label) {
        let j = i;
        while (j < n && out[j] === label) j++;
        if (j - i < minLen) for (let k = i; k < j; k++) out[k] = "C";
        i = j;
      } else i++;
    }
  };
  enforce("H", 4);
  enforce("E", 3);
  return out;
}

export async function sonifyProtein(
  protein: string,
  opts: { bpm?: number; maxResidues?: number; secStruct?: SecStruct[] } = {},
): Promise<{ blob: Blob; durationSec: number; secStruct: SecStruct[] }> {
  const bpm = opts.bpm ?? 120;
  const maxResidues = opts.maxResidues ?? 400;
  const residues = protein.slice(0, maxResidues);
  const secStruct = opts.secStruct
    ? opts.secStruct.slice(0, residues.length)
    : predictSecondaryStructure(residues);
  while (secStruct.length < residues.length) secStruct.push("C");
  const noteDur = 60 / bpm / 2; // eighth notes
  const totalDur = Math.max(0.5, residues.length * noteDur + 0.5);
  const sampleRate = 44100;
  const length = Math.ceil(totalDur * sampleRate);

  const OfflineCtx =
    (globalThis as unknown as { OfflineAudioContext: typeof OfflineAudioContext }).OfflineAudioContext;
  const ctx = new OfflineCtx(1, length, sampleRate);

  const master = ctx.createGain();
  master.gain.value = 0.6;
  master.connect(ctx.destination);

  // Per-structure voicing:
  //  H (alpha helix): legato — sine wave, overlapping notes, slow release, gentle vibrato feel via detuned partial
  //  E (beta sheet):  staccato — square/pulse, short envelope with silence gap between notes
  //  C (coil):        default triangle, moderate release
  for (let i = 0; i < residues.length; i++) {
    const aa = residues[i];
    const ss = secStruct[i];
    const start = i * noteDur;
    const midi = aaToMidi(aa);
    const freq = midiToFreq(midi);

    if (ss === "H") {
      // Legato: sustain across the full note slot with a soft overlap tail.
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq;
      const partial = ctx.createOscillator();
      partial.type = "triangle";
      partial.frequency.value = freq * 2;
      const partialGain = ctx.createGain();
      partialGain.gain.value = 0.08;
      const gain = ctx.createGain();
      const attack = 0.04;
      const release = noteDur * 0.6;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.32, start + attack);
      gain.gain.setValueAtTime(0.32, start + noteDur);
      gain.gain.exponentialRampToValueAtTime(0.001, start + noteDur + release);
      osc.connect(gain).connect(master);
      partial.connect(partialGain).connect(gain);
      osc.start(start);
      partial.start(start);
      osc.stop(start + noteDur + release + 0.02);
      partial.stop(start + noteDur + release + 0.02);
    } else if (ss === "E") {
      // Staccato: short percussive pulse, silence for the remainder of the slot.
      const hold = Math.min(noteDur * 0.35, 0.09);
      const osc = ctx.createOscillator();
      osc.type = "square";
      osc.frequency.value = freq;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.28, start + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, start + hold);
      osc.connect(gain).connect(master);
      osc.start(start);
      osc.stop(start + hold + 0.01);
    } else {
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.value = freq;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.3, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, start + noteDur * 0.9);
      osc.connect(gain).connect(master);
      osc.start(start);
      osc.stop(start + noteDur);
    }
  }

  const rendered = await ctx.startRendering();
  const blob = bufferToWav(rendered);
  return { blob, durationSec: totalDur, secStruct };
}



function bufferToWav(buffer: AudioBuffer): Blob {
  const numCh = buffer.numberOfChannels;
  const sr = buffer.sampleRate;
  const samples = buffer.length;
  const bytes = samples * numCh * 2;
  const ab = new ArrayBuffer(44 + bytes);
  const view = new DataView(ab);
  const writeStr = (off: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
  };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + bytes, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numCh, true);
  view.setUint32(24, sr, true);
  view.setUint32(28, sr * numCh * 2, true);
  view.setUint16(32, numCh * 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, bytes, true);
  let off = 44;
  for (let i = 0; i < samples; i++) {
    for (let ch = 0; ch < numCh; ch++) {
      const s = Math.max(-1, Math.min(1, buffer.getChannelData(ch)[i]));
      view.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      off += 2;
    }
  }
  return new Blob([ab], { type: "audio/wav" });
}
