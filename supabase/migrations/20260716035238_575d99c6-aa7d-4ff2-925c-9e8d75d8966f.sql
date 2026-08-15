
ALTER TABLE public.reviews ADD COLUMN IF NOT EXISTS session_id TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS reviews_session_id_key ON public.reviews (session_id) WHERE session_id IS NOT NULL;

-- Drop any existing public insert policies so only the server (service role) can insert.
DO $$
DECLARE p RECORD;
BEGIN
  FOR p IN
    SELECT policyname FROM pg_policies
    WHERE schemaname='public' AND tablename='reviews' AND cmd='INSERT'
  LOOP
    EXECUTE format('DROP POLICY %I ON public.reviews', p.policyname);
  END LOOP;
END $$;

REVOKE INSERT ON public.reviews FROM anon, authenticated;
