
UPDATE public.startups SET country_code = 'US', primary_cause = 'Product/Market Fit + Timing', lessons_rating = 5 WHERE slug = 'quibi';
UPDATE public.startups SET country_code = 'US', primary_cause = 'Fraud / Execution', lessons_rating = 5 WHERE slug = 'theranos';
UPDATE public.startups SET country_code = 'US', primary_cause = 'Competition + Execution', lessons_rating = 4, slug = 'vine' WHERE slug = 'vines';

-- Add missing timeline events
-- Quibi
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2018-08-01', 'Founded by Jeffrey Katzenberg', false FROM public.startups s WHERE s.slug = 'quibi'
ON CONFLICT DO NOTHING;
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2019-01-01', 'Raised $1B in initial funding round', true FROM public.startups s WHERE s.slug = 'quibi'
ON CONFLICT DO NOTHING;
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2020-03-01', 'COVID-19 pandemic begins', true FROM public.startups s WHERE s.slug = 'quibi'
ON CONFLICT DO NOTHING;
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2020-04-06', 'Quibi launches to underwhelming reception', true FROM public.startups s WHERE s.slug = 'quibi'
ON CONFLICT DO NOTHING;
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2020-05-01', 'Downloads plummet 90% after first week', false FROM public.startups s WHERE s.slug = 'quibi'
ON CONFLICT DO NOTHING;
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2020-10-21', 'Company announces shutdown', true FROM public.startups s WHERE s.slug = 'quibi'
ON CONFLICT DO NOTHING;

-- Theranos
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2003-01-01', 'Elizabeth Holmes founds Theranos at age 19', true FROM public.startups s WHERE s.slug = 'theranos'
ON CONFLICT DO NOTHING;
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2010-01-01', 'Raises significant venture funding', false FROM public.startups s WHERE s.slug = 'theranos'
ON CONFLICT DO NOTHING;
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2013-09-01', 'Walgreens partnership launches', true FROM public.startups s WHERE s.slug = 'theranos'
ON CONFLICT DO NOTHING;
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2014-06-01', 'Valuation reaches $9 billion', true FROM public.startups s WHERE s.slug = 'theranos'
ON CONFLICT DO NOTHING;
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2015-10-15', 'WSJ publishes Carreyrou investigation', true FROM public.startups s WHERE s.slug = 'theranos'
ON CONFLICT DO NOTHING;
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2018-06-15', 'Holmes indicted on federal fraud charges', true FROM public.startups s WHERE s.slug = 'theranos'
ON CONFLICT DO NOTHING;
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2018-09-04', 'Theranos officially dissolves', true FROM public.startups s WHERE s.slug = 'theranos'
ON CONFLICT DO NOTHING;

-- Vine
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2012-06-01', 'Vine founded', false FROM public.startups s WHERE s.slug = 'vine'
ON CONFLICT DO NOTHING;
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2012-10-01', 'Twitter acquires Vine for ~$30M', true FROM public.startups s WHERE s.slug = 'vine'
ON CONFLICT DO NOTHING;
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2013-01-24', 'Vine launches on iOS', true FROM public.startups s WHERE s.slug = 'vine'
ON CONFLICT DO NOTHING;
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2013-06-20', 'Instagram launches 15-second video', true FROM public.startups s WHERE s.slug = 'vine'
ON CONFLICT DO NOTHING;
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2014-08-01', 'Vine peaks at 200M monthly active users', true FROM public.startups s WHERE s.slug = 'vine'
ON CONFLICT DO NOTHING;
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2016-10-27', 'Twitter announces Vine discontinuation', true FROM public.startups s WHERE s.slug = 'vine'
ON CONFLICT DO NOTHING;
INSERT INTO public.timeline_events (startup_id, event_date, event, is_key_moment)
SELECT s.id, '2017-01-17', 'Vine officially shuts down', true FROM public.startups s WHERE s.slug = 'vine'
ON CONFLICT DO NOTHING;
