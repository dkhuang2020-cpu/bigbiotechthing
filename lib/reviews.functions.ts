import { createServerFn } from "@tanstack/react-start";
import { getCookie, setCookie } from "@tanstack/react-start/server";

const COOKIE_NAME = "pt_rv_sid";
const MIN_FILL_MS = 2500; // bots typically submit instantly

type SubmitInput = {
  rating: number;
  review: string;
  suggestion?: string | null;
  // Anti-bot fields
  hp?: string; // honeypot — must be empty
  loadedAt: number; // client timestamp when the form mounted
};

export const submitReview = createServerFn({ method: "POST" })
  .inputValidator((raw: unknown): SubmitInput => {
    const d = raw as Partial<SubmitInput> | null;
    if (!d || typeof d !== "object") throw new Error("Invalid payload");
    const rating = Number(d.rating);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      throw new Error("Rating must be 1–5.");
    }
    const review = String(d.review ?? "").trim();
    if (review.length < 3) throw new Error("Review is too short.");
    if (review.length > 2000) throw new Error("Review is too long.");
    const suggestion = d.suggestion ? String(d.suggestion).trim() : "";
    if (suggestion.length > 2000) throw new Error("Suggestion is too long.");
    const loadedAt = Number(d.loadedAt);
    if (!Number.isFinite(loadedAt)) throw new Error("Invalid submission.");
    return {
      rating,
      review,
      suggestion: suggestion || null,
      hp: typeof d.hp === "string" ? d.hp : "",
      loadedAt,
    };
  })
  .handler(async ({ data }) => {
    // Honeypot: bots fill hidden fields.
    if (data.hp && data.hp.trim().length > 0) {
      // Pretend success so bots don't retry.
      return { ok: true, silent: true } as const;
    }

    // Timing check: humans take at least a couple seconds.
    const elapsed = Date.now() - data.loadedAt;
    if (elapsed < MIN_FILL_MS) {
      return { ok: true, silent: true } as const;
    }

    // Server-issued session cookie: this is what enforces one-per-browser
    // beyond localStorage. httpOnly so page scripts can't clear it.
    let sid = getCookie(COOKIE_NAME);
    if (!sid) {
      sid = crypto.randomUUID();
      setCookie(COOKIE_NAME, sid, {
        httpOnly: true,
        sameSite: "lax",
        secure: true,
        path: "/",
        maxAge: 60 * 60 * 24 * 365 * 5, // 5 years
      });
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    // Has this session already submitted?
    const existing = await supabaseAdmin
      .from("reviews")
      .select("id")
      .eq("session_id", sid)
      .limit(1)
      .maybeSingle();
    if (existing.data) {
      throw new Error("You've already submitted a review from this browser.");
    }

    const { error } = await supabaseAdmin.from("reviews").insert({
      rating: data.rating,
      review: data.review,
      suggestion: data.suggestion,
      session_id: sid,
    } as never);

    if (error) {
      // Unique-violation race → treat as already-submitted.
      if ((error as { code?: string }).code === "23505") {
        throw new Error("You've already submitted a review from this browser.");
      }
      throw new Error("Could not save review.");
    }

    return { ok: true } as const;
  });

export const hasSubmittedReview = createServerFn({ method: "GET" }).handler(async () => {
  const sid = getCookie(COOKIE_NAME);
  if (!sid) return { submitted: false } as const;
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data } = await supabaseAdmin
    .from("reviews")
    .select("id")
    .eq("session_id", sid)
    .limit(1)
    .maybeSingle();
  return { submitted: !!data } as const;
});
