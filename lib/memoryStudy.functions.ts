import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const MemoryTrialInput = z.object({
  visual_correct: z.number().int().min(0).max(5),
  visual_avg_ms: z.number().int().min(0).max(120000),
  audio_correct: z.number().int().min(0).max(5),
  audio_avg_ms: z.number().int().min(0).max(120000),
});

export const submitMemoryTrial = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => MemoryTrialInput.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("memory_trials").insert({
      visual_correct: data.visual_correct,
      visual_total: 5,
      visual_avg_ms: data.visual_avg_ms,
      audio_correct: data.audio_correct,
      audio_total: 5,
      audio_avg_ms: data.audio_avg_ms,
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const getMemoryStats = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("memory_trials")
    .select("visual_correct, visual_avg_ms, audio_correct, audio_avg_ms, created_at")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  const rows = data ?? [];
  const participants = rows.length;
  const visualPct = rows.length
    ? Math.round(rows.reduce((s, r) => s + (r.visual_correct / 5) * 100, 0) / rows.length)
    : 0;
  const audioPct = rows.length
    ? Math.round(rows.reduce((s, r) => s + (r.audio_correct / 5) * 100, 0) / rows.length)
    : 0;
  const visualAvgMs = rows.length
    ? Math.round(rows.reduce((s, r) => s + r.visual_avg_ms, 0) / rows.length)
    : 0;
  const audioAvgMs = rows.length
    ? Math.round(rows.reduce((s, r) => s + r.audio_avg_ms, 0) / rows.length)
    : 0;
  const recent = rows.slice(0, 50);
  const visualHistogram = Array.from({ length: 6 }, (_, i) =>
    recent.filter((r) => r.visual_correct === i).length,
  );
  const audioHistogram = Array.from({ length: 6 }, (_, i) =>
    recent.filter((r) => r.audio_correct === i).length,
  );
  return {
    participants,
    visualAccuracyPct: visualPct,
    audioAccuracyPct: audioPct,
    visualAvgMs,
    audioAvgMs,
    visualHistogram,
    audioHistogram,
  };
});
