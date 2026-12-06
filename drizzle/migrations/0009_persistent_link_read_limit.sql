CREATE TABLE public.link_read_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.link_read_events TO service_role;
REVOKE ALL ON public.link_read_events FROM anon, authenticated;
ALTER TABLE public.link_read_events ENABLE ROW LEVEL SECURITY;
CREATE INDEX link_read_events_user_created_idx ON public.link_read_events (user_id, created_at DESC);
CREATE OR REPLACE FUNCTION public.consume_link_read_quota()
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  current_user_id uuid := auth.uid();
  reads_in_window integer;
BEGIN
  IF current_user_id IS NULL THEN
    RETURN false;
  END IF;

  PERFORM pg_advisory_xact_lock(hashtextextended(current_user_id::text, 0));
  DELETE FROM public.link_read_events
  WHERE user_id = current_user_id
    AND created_at < now() - interval '24 hours';

  SELECT count(*)::integer INTO reads_in_window
  FROM public.link_read_events
  WHERE user_id = current_user_id
    AND created_at > now() - interval '1 hour';

  IF reads_in_window >= 8 THEN
    RETURN false;
  END IF;

  INSERT INTO public.link_read_events (user_id) VALUES (current_user_id);
  RETURN true;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.consume_link_read_quota() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.consume_link_read_quota() TO authenticated, service_role;