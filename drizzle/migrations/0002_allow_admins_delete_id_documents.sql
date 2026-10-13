CREATE POLICY "Authenticated users can delete id documents"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'id-documents');