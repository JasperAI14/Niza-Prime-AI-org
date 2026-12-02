COMMENT ON COLUMN public.app_user_connections.docs_folder_id IS 'DEPRECATED: Google Drive folder metadata; cloud saves use each user’s connected provider.';
COMMENT ON COLUMN public.app_user_connections.images_folder_id IS 'DEPRECATED: Google Drive folder metadata; cloud saves use each user’s connected provider.';
COMMENT ON COLUMN public.app_user_connections.videos_folder_id IS 'DEPRECATED: Google Drive folder metadata; cloud saves use each user’s connected provider.';
COMMENT ON TABLE public.drive_saved_files IS 'DEPRECATED: replaced by cloud_saved_files for user-owned Puter and Dropbox saves.';

CREATE TABLE public.cloud_saved_files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  save_key text NOT NULL,
  provider text NOT NULL CHECK (provider IN ('puter', 'dropbox')),
  folder_kind text NOT NULL CHECK (folder_kind IN ('Documents', 'Images', 'Videos')),
  file_name text NOT NULL,
  mime_type text NOT NULL,
  provider_file_id text,
  web_url text,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'saved', 'failed')),
  error_message text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, provider, save_key)
);
GRANT SELECT ON public.cloud_saved_files TO authenticated;
GRANT ALL ON public.cloud_saved_files TO service_role;
ALTER TABLE public.cloud_saved_files ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read their own cloud save statuses"
  ON public.cloud_saved_files FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()));
CREATE INDEX cloud_saved_files_user_created_idx
  ON public.cloud_saved_files (user_id, created_at DESC);

CREATE OR REPLACE FUNCTION public.claim_daily_image_credit()
RETURNS TABLE (allowed boolean, used integer, image_limit integer, reset_at timestamptz)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_plan text;
  v_limit integer;
  v_used integer;
  v_start timestamptz;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  SELECT COALESCE(p.plan, 'free') INTO v_plan
  FROM public.profiles AS p
  WHERE p.id = v_user_id;
  v_limit := CASE WHEN v_plan = 'premium' THEN 15 ELSE 8 END;

  INSERT INTO public.usage (user_id)
  VALUES (v_user_id)
  ON CONFLICT (user_id) DO NOTHING;

  UPDATE public.usage AS u
  SET image_count = CASE
        WHEN u.image_window_start <= now() - interval '24 hours' THEN 1
        ELSE u.image_count + 1
      END,
      image_window_start = CASE
        WHEN u.image_window_start <= now() - interval '24 hours' THEN now()
        ELSE u.image_window_start
      END
  WHERE u.user_id = v_user_id
    AND (u.image_window_start <= now() - interval '24 hours' OR u.image_count < v_limit)
  RETURNING u.image_count, u.image_window_start
  INTO v_used, v_start;

  IF FOUND THEN
    RETURN QUERY SELECT true, v_used, v_limit, v_start + interval '24 hours';
    RETURN;
  END IF;

  SELECT u.image_count, u.image_window_start
  INTO v_used, v_start
  FROM public.usage AS u
  WHERE u.user_id = v_user_id;

  RETURN QUERY SELECT false, v_used, v_limit, v_start + interval '24 hours';
END;
$$;
REVOKE ALL ON FUNCTION public.claim_daily_image_credit() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.claim_daily_image_credit() TO authenticated;