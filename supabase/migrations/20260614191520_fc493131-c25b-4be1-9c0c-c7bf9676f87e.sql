CREATE TABLE public.public_trials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  motif_correct integer NOT NULL,
  motif_total integer NOT NULL DEFAULT 10,
  motif_avg_ms integer NOT NULL,
  mutation_correct integer NOT NULL,
  mutation_total integer NOT NULL DEFAULT 10,
  mutation_avg_ms integer NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT INSERT, SELECT ON public.public_trials TO anon;
GRANT INSERT, SELECT ON public.public_trials TO authenticated;
GRANT ALL ON public.public_trials TO service_role;

ALTER TABLE public.public_trials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a trial result"
ON public.public_trials FOR INSERT
TO anon, authenticated
WITH CHECK (
  motif_correct BETWEEN 0 AND 10
  AND motif_total = 10
  AND motif_avg_ms BETWEEN 0 AND 120000
  AND mutation_correct BETWEEN 0 AND 10
  AND mutation_total = 10
  AND mutation_avg_ms BETWEEN 0 AND 120000
);

CREATE POLICY "Anyone can read aggregate trial results"
ON public.public_trials FOR SELECT
TO anon, authenticated
USING (true);
