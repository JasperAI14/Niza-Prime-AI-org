ALTER TABLE public.app_user_connections
  ADD COLUMN IF NOT EXISTS docs_folder_id text,
  ADD COLUMN IF NOT EXISTS images_folder_id text,
  ADD COLUMN IF NOT EXISTS videos_folder_id text;

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS referral_code text,
  ADD COLUMN IF NOT EXISTS referred_by uuid,
  ADD COLUMN IF NOT EXISTS discovery_source text,
  ADD COLUMN IF NOT EXISTS onboarding_completed_at timestamptz;

ALTER TABLE public.messages
  ADD COLUMN IF NOT EXISTS attachments jsonb NOT NULL DEFAULT '[]'::jsonb;

CREATE UNIQUE INDEX IF NOT EXISTS profiles_referral_code_unique
  ON public.profiles (referral_code)
  WHERE referral_code IS NOT NULL;

CREATE TABLE public.promo_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL,
  active boolean NOT NULL DEFAULT true,
  starts_at timestamptz,
  expires_at timestamptz,
  max_redemptions integer,
  per_user_limit integer NOT NULL DEFAULT 1,
  reward_days integer NOT NULL DEFAULT 31,
  unlock_total boolean NOT NULL DEFAULT false,
  unlock_chat boolean NOT NULL DEFAULT false,
  unlock_images boolean NOT NULL DEFAULT false,
  unlock_video boolean NOT NULL DEFAULT false,
  text_limit integer,
  image_limit integer,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.promo_codes TO service_role;
ALTER TABLE public.promo_codes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins manage promo codes" ON public.promo_codes
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE UNIQUE INDEX promo_codes_normalized_code_unique ON public.promo_codes (lower(code));

CREATE TABLE public.promo_redemptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  promo_code_id uuid NOT NULL REFERENCES public.promo_codes(id),
  user_id uuid NOT NULL,
  redeemed_at timestamptz NOT NULL DEFAULT now(),
  reward_expires_at timestamptz,
  UNIQUE (promo_code_id, user_id)
);
GRANT ALL ON public.promo_redemptions TO service_role;
ALTER TABLE public.promo_redemptions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read promo redemptions" ON public.promo_redemptions
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));
CREATE POLICY "Users read own promo redemptions" ON public.promo_redemptions
  FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE TABLE public.drive_saved_files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  save_key text NOT NULL,
  drive_file_id text,
  folder_kind text NOT NULL,
  file_name text NOT NULL,
  mime_type text NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  error_message text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, save_key)
);
GRANT ALL ON public.drive_saved_files TO service_role;
ALTER TABLE public.drive_saved_files ENABLE ROW LEVEL SECURITY;
CREATE INDEX drive_saved_files_user_created_idx ON public.drive_saved_files (user_id, created_at DESC);

CREATE TABLE public.onboarding_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  event_name text NOT NULL,
  properties jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.onboarding_events TO service_role;
ALTER TABLE public.onboarding_events ENABLE ROW LEVEL SECURITY;
CREATE INDEX onboarding_events_created_idx ON public.onboarding_events (created_at DESC);