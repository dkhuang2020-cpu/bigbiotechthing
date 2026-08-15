-- Link applicants to auth users (nullable; legacy rows stay valid)
ALTER TABLE public.applicants
  ADD COLUMN IF NOT EXISTS user_id uuid UNIQUE REFERENCES auth.users(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS applicants_user_id_idx ON public.applicants(user_id);

-- Trial sessions: one row per completed 10-round trial
CREATE TABLE IF NOT EXISTS public.trial_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  score_pct integer NOT NULL CHECK (score_pct BETWEEN 0 AND 100),
  rounds_total integer NOT NULL DEFAULT 10 CHECK (rounds_total > 0),
  rounds_correct integer NOT NULL CHECK (rounds_correct >= 0),
  avg_response_ms integer,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.trial_sessions TO authenticated;
GRANT ALL ON public.trial_sessions TO service_role;

ALTER TABLE public.trial_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own trial sessions"
  ON public.trial_sessions FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can read all trial sessions"
  ON public.trial_sessions FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- All writes via service_role only (server fns enforce app rules)
CREATE POLICY "No client inserts to trial_sessions"
  ON public.trial_sessions FOR INSERT TO authenticated, anon
  WITH CHECK (false);

CREATE POLICY "No client updates to trial_sessions"
  ON public.trial_sessions FOR UPDATE TO authenticated, anon
  USING (false) WITH CHECK (false);

CREATE POLICY "No client deletes from trial_sessions"
  ON public.trial_sessions FOR DELETE TO authenticated, anon
  USING (false);
