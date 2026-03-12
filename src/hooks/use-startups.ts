import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Startup, FailureReason, TimelineEvent, Sector, Severity, FailureCategory } from '@/types/startup';

interface DbStartup {
  id: string;
  slug: string;
  name: string;
  logo_url: string | null;
  country: string;
  country_code: string;
  sector: string;
  founded_year: number;
  closed_year: number;
  amount_raised: number | null;
  team_size: number | null;
  investors: string | null;
  story: string | null;
  key_lessons: string | null;
  is_published: boolean | null;
  views: number | null;
  primary_cause: string;
  lessons_rating: number;
  failure_reasons: { category: string; description: string; severity: string }[];
  timeline_events: { event_date: string; event: string; is_key_moment: boolean | null }[];
}

function mapDbToStartup(db: DbStartup): Startup {
  const lessons: string[] = (() => {
    try {
      const parsed = JSON.parse(db.key_lessons || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return db.key_lessons ? [db.key_lessons] : [];
    }
  })();

  return {
    id: db.id,
    slug: db.slug,
    name: db.name,
    logo_url: db.logo_url ?? undefined,
    country: db.country,
    country_code: db.country_code || 'US',
    sector: db.sector as Sector,
    founded_year: db.founded_year,
    closed_year: db.closed_year,
    amount_raised: db.amount_raised ?? 0,
    team_size: db.team_size ?? 0,
    investors: db.investors ?? '',
    story: db.story ?? '',
    key_lessons: lessons,
    failure_reasons: (db.failure_reasons || []).map(r => ({
      category: r.category as FailureCategory,
      description: r.description,
      severity: r.severity as Severity,
    })),
    timeline: (db.timeline_events || [])
      .sort((a, b) => a.event_date.localeCompare(b.event_date))
      .map(t => ({ date: t.event_date, event: t.event })),
    is_published: db.is_published ?? false,
    views: db.views ?? 0,
    primary_cause: db.primary_cause || '',
    lessons_rating: db.lessons_rating ?? 3,
  };
}

export function useStartups() {
  return useQuery({
    queryKey: ['startups'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('startups')
        .select('*, failure_reasons(*), timeline_events(*)')
        .eq('is_published', true);
      if (error) throw error;
      return (data as unknown as DbStartup[]).map(mapDbToStartup);
    },
  });
}

export function useStartupBySlug(slug: string | undefined) {
  return useQuery({
    queryKey: ['startup', slug],
    queryFn: async () => {
      if (!slug) return null;
      const { data, error } = await supabase
        .from('startups')
        .select('*, failure_reasons(*), timeline_events(*)')
        .eq('slug', slug)
        .single();
      if (error) throw error;
      return mapDbToStartup(data as unknown as DbStartup);
    },
    enabled: !!slug,
  });
}
