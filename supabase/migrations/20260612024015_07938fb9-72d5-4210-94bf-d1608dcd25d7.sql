-- Lock down user_roles: only service_role can write. Explicit restrictive policies make intent clear.
REVOKE INSERT, UPDATE, DELETE ON public.user_roles FROM authenticated, anon;

CREATE POLICY "Only service role can insert roles"
  ON public.user_roles FOR INSERT
  TO authenticated, anon
  WITH CHECK (false);

CREATE POLICY "Only service role can update roles"
  ON public.user_roles FOR UPDATE
  TO authenticated, anon
  USING (false) WITH CHECK (false);

CREATE POLICY "Only service role can delete roles"
  ON public.user_roles FOR DELETE
  TO authenticated, anon
  USING (false);

-- Allow public applicant submissions via Data API as well (server fn already uses service_role).
CREATE POLICY "Anyone can submit an application"
  ON public.applicants FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(full_name) BETWEEN 1 AND 120
    AND char_length(email) BETWEEN 3 AND 200
    AND char_length(background) BETWEEN 1 AND 80
    AND trials_completed = 0
    AND motif_detection_pct IS NULL
  );
GRANT INSERT ON public.applicants TO anon, authenticated;

-- has_role is only needed inside RLS policies (runs with definer privileges there).
-- Revoke direct EXECUTE from anon/authenticated to prevent enumeration via PostgREST RPC.
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO service_role;
