import { createServerFn } from "@tanstack/react-start";

export type AnalyticsBucket = { date: string; count: number };
export type AnalyticsPayload = {
  totals: {
    mutationTrials: number;
    memoryTrials: number;
    totalTrials: number;
    avgMutationCorrect: number; // 0-5
    avgMotifCorrect: number;    // 0-5
    avgVisualCorrect: number;   // 0-5
    avgAudioCorrect: number;    // 0-5
    lastActivity: string | null;
  };
  daily: AnalyticsBucket[]; // last 14 days, both studies combined
};

const DAY_MS = 86_400_000;

export const getAnalytics = createServerFn({ method: "GET" }).handler(
  async (): Promise<AnalyticsPayload> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const [mut, mem] = await Promise.all([
      supabaseAdmin
        .from("public_trials")
        .select("motif_correct, mutation_correct, created_at")
        .order("created_at", { ascending: false }),
      supabaseAdmin
        .from("memory_trials")
        .select("visual_correct, audio_correct, created_at")
        .order("created_at", { ascending: false }),
    ]);

    if (mut.error) throw new Error(mut.error.message);
    if (mem.error) throw new Error(mem.error.message);

    const mutRows = mut.data ?? [];
    const memRows = mem.data ?? [];

    const avg = (nums: number[]) =>
      nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0;

    // last 14 days daily counts
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    const buckets: AnalyticsBucket[] = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date(today.getTime() - i * DAY_MS);
      buckets.push({ date: d.toISOString().slice(0, 10), count: 0 });
    }
    const bump = (iso: string) => {
      const day = iso.slice(0, 10);
      const b = buckets.find((x) => x.date === day);
      if (b) b.count += 1;
    };
    for (const r of mutRows) if (r.created_at) bump(r.created_at);
    for (const r of memRows) if (r.created_at) bump(r.created_at);

    const lastMut = mutRows[0]?.created_at ?? null;
    const lastMem = memRows[0]?.created_at ?? null;
    const lastActivity =
      lastMut && lastMem
        ? new Date(lastMut) > new Date(lastMem)
          ? lastMut
          : lastMem
        : lastMut ?? lastMem;

    return {
      totals: {
        mutationTrials: mutRows.length,
        memoryTrials: memRows.length,
        totalTrials: mutRows.length + memRows.length,
        avgMotifCorrect: +avg(mutRows.map((r) => r.motif_correct ?? 0)).toFixed(2),
        avgMutationCorrect: +avg(mutRows.map((r) => r.mutation_correct ?? 0)).toFixed(2),
        avgVisualCorrect: +avg(memRows.map((r) => r.visual_correct ?? 0)).toFixed(2),
        avgAudioCorrect: +avg(memRows.map((r) => r.audio_correct ?? 0)).toFixed(2),
        lastActivity,
      },
      daily: buckets,
    };
  },
);
