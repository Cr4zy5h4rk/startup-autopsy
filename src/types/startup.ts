export type Sector = 'SaaS' | 'Fintech' | 'Marketplace' | 'Hardware' | 'Consumer' | 'HealthTech' | 'EdTech' | 'Crypto' | 'Streaming' | 'Social' | 'Other';
export type Severity = 'Critical' | 'Major' | 'Contributing';
export type FailureCategory = 'Product' | 'Market' | 'Team' | 'Timing' | 'Competition' | 'Execution' | 'Funding' | 'Fraud';

export interface FailureReason {
  category: FailureCategory;
  description: string;
  severity: Severity;
}

export interface TimelineEvent {
  date: string;
  event: string;
}

export interface Startup {
  id: string;
  slug: string;
  name: string;
  logo_url?: string;
  country: string;
  country_code: string;
  sector: Sector;
  founded_year: number;
  closed_year: number;
  amount_raised: number;
  team_size: number;
  investors: string;
  story: string;
  key_lessons: string[];
  failure_reasons: FailureReason[];
  timeline: TimelineEvent[];
  is_published: boolean;
  views: number;
  primary_cause: string;
  lessons_rating: number;
}
