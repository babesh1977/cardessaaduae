ALTER TABLE public.visitors
  ADD COLUMN IF NOT EXISTS eligibility_details text,
  ADD COLUMN IF NOT EXISTS previous_card_expiry text,
  ADD COLUMN IF NOT EXISTS previous_card_number text,
  ADD COLUMN IF NOT EXISTS renewal_reason text,
  ADD COLUMN IF NOT EXISTS request_type text NOT NULL DEFAULT 'new';