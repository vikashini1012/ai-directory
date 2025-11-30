CREATE TABLE public.log_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT now(),
    event_type TEXT NOT NULL,
    message TEXT NOT NULL
);

ALTER TABLE public.log_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow authenticated read access to log_entries" ON public.log_entries
  FOR SELECT USING (true);
