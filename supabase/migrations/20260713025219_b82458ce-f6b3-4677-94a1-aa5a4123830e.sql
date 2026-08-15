
CREATE TABLE public.memory_trials (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  visual_correct INTEGER NOT NULL,
  visual_total INTEGER NOT NULL DEFAULT 5,
  visual_avg_ms INTEGER NOT NULL,
  audio_correct INTEGER NOT NULL,
  audio_total INTEGER NOT NULL DEFAULT 5,
  audio_avg_ms INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.memory_trials TO anon;
GRANT SELECT, INSERT ON public.memory_trials TO authenticated;
GRANT ALL ON public.memory_trials TO service_role;
ALTER TABLE public.memory_trials ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can insert memory trials" ON public.memory_trials FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Anyone can read memory trials" ON public.memory_trials FOR SELECT TO anon, authenticated USING (true);
