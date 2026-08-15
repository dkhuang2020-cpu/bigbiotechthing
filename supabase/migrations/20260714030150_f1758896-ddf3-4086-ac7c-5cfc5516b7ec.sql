DROP POLICY IF EXISTS "Anyone can insert memory trials" ON public.memory_trials;
CREATE POLICY "Anyone can submit a memory trial result"
ON public.memory_trials
FOR INSERT
TO anon, authenticated
WITH CHECK (
  visual_correct >= 0 AND visual_correct <= 5
  AND visual_total = 5
  AND visual_avg_ms >= 0 AND visual_avg_ms <= 120000
  AND audio_correct >= 0 AND audio_correct <= 5
  AND audio_total = 5
  AND audio_avg_ms >= 0 AND audio_avg_ms <= 120000
);