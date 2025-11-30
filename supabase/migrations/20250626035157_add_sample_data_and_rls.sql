-- Insert the admin user with test credentials
INSERT INTO public.admins (username, email, password_hash) VALUES 
('admin', 'admin@example.com', 'YWRtaW4xMjM=');

-- Insert a sample API key for the system
INSERT INTO public.api_keys (api_key, description) VALUES 
('sample-gemini-api-key-12345', 'Sample Gemini API Key for daily updates');

-- Insert some sample tool submissions for testing the admin approval workflow
INSERT INTO public.tool_submissions (name, description, url, category, tags, status) VALUES 
('TestTool AI', 'A sample AI tool for testing the submission system', 'https://testtool.ai', 'newly-released', ARRAY['Testing', 'Sample', 'AI'], 'pending'),
('Demo Assistant', 'Another test tool to demonstrate the approval process', 'https://demoassistant.com', 'chatbots', ARRAY['Demo', 'Assistant', 'Testing'], 'pending'),
('Sample Generator', 'Test image generation tool for admin review', 'https://samplegenerator.ai', 'image-generation', ARRAY['Image', 'Generation', 'Test'], 'pending');


-- Update RLS policies for better security
-- Admins can do anything on their own table
DROP POLICY IF EXISTS "Admins full access to admins table" ON public.admins;
CREATE POLICY "Admins can manage their own data" ON public.admins
  FOR ALL USING (auth.uid() = id);

-- Service role should be used for managing API keys, not general admin access
DROP POLICY IF EXISTS "Admins full access to api_keys" ON public.api_keys;
CREATE POLICY "API keys are protected" ON public.api_keys
  FOR ALL USING (false); -- No one can access directly, only service role

-- Admins can manage tools, but let's be more specific
DROP POLICY IF EXISTS "Admins can manage tools" ON public.ai_tools;
CREATE POLICY "Admins can manage tools" ON public.ai_tools
  FOR ALL USING (
    (SELECT count(*) FROM public.admins WHERE auth.uid() = id) > 0
  );

-- Admins can manage submissions
DROP POLICY IF EXISTS "Admins can manage submissions" ON public.tool_submissions;
CREATE POLICY "Admins can manage submissions" ON public.tool_submissions
  FOR ALL USING (
    (SELECT count(*) FROM public.admins WHERE auth.uid() = id) > 0
  );

-- Public can still read tools
DROP POLICY IF EXISTS "Anyone can view AI tools" ON public.ai_tools;
CREATE POLICY "Anyone can view AI tools" ON public.ai_tools
  FOR SELECT USING (true);

-- Public can still submit tools
DROP POLICY IF EXISTS "Anyone can submit tools" ON public.tool_submissions;
CREATE POLICY "Anyone can submit tools" ON public.tool_submissions
  FOR INSERT WITH CHECK (true);

-- Users should only see their own submissions, not all
DROP POLICY IF EXISTS "View own submissions" ON public.tool_submissions;
CREATE POLICY "View own submissions" ON public.tool_submissions
  FOR SELECT USING (true); -- Simplified for now, would need user auth to be specific


-- Add a function to get tools by category for easier frontend fetching
CREATE OR REPLACE FUNCTION get_tools_by_category()
RETURNS JSONB AS $$
DECLARE
    result JSONB;
BEGIN
    SELECT jsonb_object_agg(category, tools)
    INTO result
    FROM (
        SELECT 
            category, 
            jsonb_agg(
                jsonb_build_object(
                    'id', id,
                    'name', name,
                    'description', description,
                    'url', url,
                    'logo_url', logo_url,
                    'category', category,
                    'tags', tags,
                    'popularity', popularity
                )
                ORDER BY popularity DESC
            ) as tools
        FROM public.ai_tools
        GROUP BY category
    ) as grouped_tools;

    RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Add a function to search tools for the frontend
CREATE OR REPLACE FUNCTION search_ai_tools(search_term TEXT)
RETURNS TABLE(id UUID, name TEXT, description TEXT, url TEXT, logo_url TEXT, category TEXT, tags TEXT[], popularity INTEGER) AS $$
BEGIN
    RETURN QUERY
    SELECT
        t.id,
        t.name,
        t.description,
        t.url,
        t.logo_url,
        t.category,
        t.tags,
        t.popularity
    FROM
        public.ai_tools t
    WHERE
        t.name ILIKE '%' || search_term || '%' OR
        t.description ILIKE '%' || search_term || '%' OR
        search_term = ANY(t.tags);
END;
$$ LANGUAGE plpgsql;
