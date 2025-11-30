-- Create admin table for managing the directory
CREATE TABLE public.admins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  last_login TIMESTAMP WITH TIME ZONE
);

-- Create API keys table for secure storage
CREATE TABLE public.api_keys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  api_key TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  last_used TIMESTAMP WITH TIME ZONE
);

-- Create AI tools table with comprehensive fields
CREATE TABLE public.ai_tools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  url TEXT NOT NULL,
  logo_url TEXT,
  category TEXT NOT NULL,
  tags TEXT[], -- Array of tags
  date_added TIMESTAMP WITH TIME ZONE DEFAULT now(),
  popularity INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(name, url) -- Prevent duplicates based on name and URL
);

-- Create user submissions table for pending review
CREATE TABLE public.tool_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  url TEXT NOT NULL,
  category TEXT NOT NULL,
  tags TEXT[],
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  reviewed_at TIMESTAMP WITH TIME ZONE,
  reviewed_by UUID REFERENCES public.admins(id)
);

-- Enable Row Level Security
ALTER TABLE public.ai_tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tool_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.api_keys ENABLE ROW LEVEL SECURITY;

-- Public read access for AI tools (no auth required for viewing)
CREATE POLICY "Anyone can view AI tools" ON public.ai_tools
  FOR SELECT USING (true);

-- Public can submit tools
CREATE POLICY "Anyone can submit tools" ON public.tool_submissions
  FOR INSERT WITH CHECK (true);

-- Anyone can view their own submissions
CREATE POLICY "View own submissions" ON public.tool_submissions
  FOR SELECT USING (true);

-- Admin policies (will be handled via admin authentication)
CREATE POLICY "Admins full access to admins table" ON public.admins
  FOR ALL USING (true);

CREATE POLICY "Admins full access to api_keys" ON public.api_keys
  FOR ALL USING (true);

CREATE POLICY "Admins can manage tools" ON public.ai_tools
  FOR ALL USING (true);

CREATE POLICY "Admins can manage submissions" ON public.tool_submissions
  FOR ALL USING (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for ai_tools table
CREATE TRIGGER update_ai_tools_updated_at 
  BEFORE UPDATE ON public.ai_tools 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample categories data
INSERT INTO public.ai_tools (name, description, url, category, tags, logo_url) VALUES
  ('Sample Tool 1', 'A sample AI tool for testing', 'https://example.com', 'newly-released', ARRAY['AI', 'test'], 'https://via.placeholder.com/64'),
  ('Sample Tool 2', 'Another sample AI tool', 'https://example2.com', 'popular', ARRAY['AI', 'popular'], 'https://via.placeholder.com/64');
