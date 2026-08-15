import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const TrialResultInput = z.object({
  motif_correct: z.number().int().min(0).max(5),
  motif_avg_ms: z.number().int().min(0).max(120000),
  mutation_correct: z.number().int().min(0).max(5),
  mutation_avg_ms: z.number().int().min(0).max(120000),
});

export const submitPublicTrial = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => TrialResultInput.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("public_trials").insert({
      motif_correct: data.motif_correct,
      motif_total: 5,
      motif_avg_ms: data.motif_avg_ms,
      mutation_correct: data.mutation_correct,
      mutation_total: 5,
      mutation_avg_ms: data.mutation_avg_ms,
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const getStudyStats = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  const { data, error } = await supabaseAdmin
    .from("public_trials")
    .select("motif_correct, mutation_correct, motif_avg_ms, mutation_avg_ms, created_at")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  const rows = data ?? [];

  // Only include rows that fit the current 0–5 scoring scale.
  const validRows = rows.filter(
    (r) => r.motif_correct >= 0 && r.motif_correct <= 5 && r.mutation_correct >= 0 && r.mutation_correct <= 5,
  );

  const participants = validRows.length;
  const trials = validRows.length * 2;

  const motifAvg = validRows.length
    ? validRows.reduce((s, r) => s + (r.motif_correct / 5) * 100, 0) / validRows.length
    : 0;
  const mutationAvg = validRows.length
    ? validRows.reduce((s, r) => s + (r.mutation_correct / 5) * 100, 0) / validRows.length
    : 0;

  const motifRtMs = validRows.length
    ? Math.round(validRows.reduce((s, r) => s + r.motif_avg_ms, 0) / validRows.length)
    : 0;
  const mutationRtMs = validRows.length
    ? Math.round(validRows.reduce((s, r) => s + r.mutation_avg_ms, 0) / validRows.length)
    : 0;

  const recent = validRows.slice(0, 50);
  const visualHistogram = Array.from({ length: 6 }, (_, i) =>
    recent.filter((r) => r.motif_correct === i).length,
  );
  const audioHistogram = Array.from({ length: 6 }, (_, i) =>
    recent.filter((r) => r.mutation_correct === i).length,
  );

  return {
    participants,
    trials,
    motifDetectionPct: Math.round(motifAvg),
    mutationDetectionPct: Math.round(mutationAvg),
    motifAvgMs: motifRtMs,
    mutationAvgMs: mutationRtMs,
    visualHistogram,
    audioHistogram,
  };
});

export const listApplicants = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: roleRow } = await context.supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", context.userId)
      .eq("role", "admin")
      .maybeSingle();
    if (!roleRow) throw new Error("Forbidden");
    const { data, error } = await context.supabase
      .from("public_trials")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return { trials: data ?? [] };
  });
