
-- Add missing columns to startups table
ALTER TABLE public.startups ADD COLUMN IF NOT EXISTS country_code text DEFAULT '';
ALTER TABLE public.startups ADD COLUMN IF NOT EXISTS primary_cause text DEFAULT '';
ALTER TABLE public.startups ADD COLUMN IF NOT EXISTS lessons_rating integer DEFAULT 3;

-- Enable RLS on all tables
ALTER TABLE public.startups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.failure_reasons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.timeline_events ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Allow public read access on startups" ON public.startups FOR SELECT USING (true);
CREATE POLICY "Allow public read access on failure_reasons" ON public.failure_reasons FOR SELECT USING (true);
CREATE POLICY "Allow public read access on timeline_events" ON public.timeline_events FOR SELECT USING (true);
