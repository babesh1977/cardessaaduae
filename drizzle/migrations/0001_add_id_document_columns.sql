ALTER TABLE public.visitors ADD COLUMN id_front_path TEXT;
ALTER TABLE public.visitors ADD COLUMN id_back_path TEXT;
COMMENT ON COLUMN public.visitors.id_number IS 'DEPRECATED: replaced by id_front_path/id_back_path image uploads';

CREATE POLICY "Anyone can upload id documents"
ON storage.objects FOR INSERT TO anon, authenticated
WITH CHECK (bucket_id = 'id-documents');

CREATE POLICY "Authenticated users can view id documents"
ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'id-documents');