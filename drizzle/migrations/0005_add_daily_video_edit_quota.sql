ALTER TABLE public.usage
  ADD COLUMN IF NOT EXISTS video_edit_count integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS video_edit_window_start timestamptz NOT NULL DEFAULT now();

CREATE OR REPLACE FUNCTION public.claim_daily_video_edit()
RETURNS TABLE (allowed boolean, used integer, edit_limit integer, reset_at timestamptz)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_used integer;
  v_start timestamptz;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  INSERT INTO public.usage (user_id)
  VALUES (v_user_id)
  ON CONFLICT (user_id) DO NOTHING;

  UPDATE public.usage AS u
  SET video_edit_count = CASE
        WHEN u.video_edit_window_start <= now() - interval '24 hours' THEN 1
        ELSE u.video_edit_count + 1
      END,
      video_edit_window_start = CASE
        WHEN u.video_edit_window_start <= now() - interval '24 hours' THEN now()
        ELSE u.video_edit_window_start
      END
  WHERE u.user_id = v_user_id
    AND (u.video_edit_window_start <= now() - interval '24 hours' OR u.video_edit_count < 10)
  RETURNING u.video_edit_count, u.video_edit_window_start
  INTO v_used, v_start;

  IF FOUND THEN
    RETURN QUERY SELECT true, v_used, 10, v_start + interval '24 hours';
    RETURN;
  END IF;

  SELECT u.video_edit_count, u.video_edit_window_start
  INTO v_used, v_start
  FROM public.usage AS u
  WHERE u.user_id = v_user_id;

  RETURN QUERY SELECT false, v_used, 10, v_start + interval '24 hours';
END;
$$;

REVOKE ALL ON FUNCTION public.claim_daily_video_edit() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.claim_daily_video_edit() TO authenticated;