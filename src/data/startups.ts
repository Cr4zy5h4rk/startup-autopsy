import { Startup } from '@/types/startup';

export const startups: Startup[] = [
  {
    id: '1',
    slug: 'quibi',
    name: 'Quibi',
    country: 'United States',
    country_code: 'US',
    sector: 'Streaming',
    founded_year: 2018,
    closed_year: 2020,
    amount_raised: 1750000000,
    team_size: 250,
    investors: 'Jeffrey Katzenberg, Meg Whitman, JPMorgan, Goldman Sachs',
    story: `Quibi was a short-form streaming platform founded by Hollywood veteran Jeffrey Katzenberg and led by former HP CEO Meg Whitman. The company raised an astonishing $1.75 billion before launching, promising to revolutionize mobile entertainment with "quick bites" of premium content — episodes of 10 minutes or less.

The platform launched in April 2020, right as the COVID-19 pandemic locked everyone at home. Quibi's core thesis — that people would watch premium short-form content on their phones during commutes and lunch breaks — evaporated overnight. With everyone stuck at home in front of TVs, there was no reason to watch tiny-screen content.

Beyond timing, Quibi made fundamental product mistakes: no ability to screenshot or share content (death sentence for virality), no TV casting at launch, and content that failed to generate cultural conversation. The company shut down just six months after launch, returning remaining funds to investors.`,
    key_lessons: [
      'Timing kills even well-funded ideas — launching a mobile-first platform during a stay-at-home pandemic was catastrophic.',
      'Content without shareability is invisible — if users can\'t clip, meme, or share your content, it won\'t spread.',
      'Raising too much money creates false confidence — $1.75B couldn\'t buy product-market fit.',
    ],
    failure_reasons: [
      { category: 'Timing', description: 'Launched during COVID-19 when the core use case (mobile viewing during commutes) disappeared entirely.', severity: 'Critical' },
      { category: 'Product', description: 'No sharing features, no TV casting, no social features — made the content invisible to potential users.', severity: 'Critical' },
      { category: 'Market', description: 'Premium short-form content had no proven market. Users already had TikTok and YouTube for free.', severity: 'Major' },
      { category: 'Competition', description: 'Competed against free platforms (TikTok, YouTube) and established streamers (Netflix, Disney+) simultaneously.', severity: 'Major' },
      { category: 'Execution', description: 'Over-indexed on Hollywood talent, under-indexed on tech product fundamentals.', severity: 'Contributing' },
    ],
    timeline: [
      { date: 'Aug 2018', event: 'Founded by Jeffrey Katzenberg' },
      { date: 'Jan 2019', event: 'Raised $1B in initial funding round' },
      { date: 'Mar 2020', event: 'COVID-19 pandemic begins, lockdowns start' },
      { date: 'Apr 2020', event: 'Quibi launches to underwhelming reception' },
      { date: 'May 2020', event: 'Downloads plummet 90% after first week' },
      { date: 'Oct 2020', event: 'Company announces shutdown, just 6 months after launch' },
    ],
    is_published: true,
    views: 15420,
    primary_cause: 'Product/Market Fit + Timing',
    lessons_rating: 5,
  },
  {
    id: '2',
    slug: 'theranos',
    name: 'Theranos',
    country: 'United States',
    country_code: 'US',
    sector: 'HealthTech',
    founded_year: 2003,
    closed_year: 2018,
    amount_raised: 945000000,
    team_size: 800,
    investors: 'Draper Fisher Jurvetson, Larry Ellison, Walgreens, Rupert Murdoch',
    story: `Theranos promised to revolutionize blood testing with a device called the Edison that could run hundreds of tests from a single drop of blood. Founded by Elizabeth Holmes at age 19, the company attracted celebrity investors, powerful board members (Henry Kissinger, George Shultz), and a peak valuation of $9 billion.

The problem was simple and devastating: the technology never worked. The Edison device could perform only a fraction of the tests claimed, and even those were unreliable. Theranos secretly ran most samples on conventional machines from Siemens and other manufacturers, while publicly maintaining the fiction of their revolutionary technology.

A Wall Street Journal investigation by John Carreyrou in 2015 exposed the fraud. Federal investigations followed, and Holmes was eventually convicted of fraud in 2022. Theranos became the definitive cautionary tale of Silicon Valley hubris — proving that "fake it till you make it" has lethal consequences in healthcare.`,
    key_lessons: [
      'Due diligence is non-negotiable — prestigious board members and famous investors are not substitutes for technical verification.',
      'Hype ≠ product — a compelling narrative and charismatic founder cannot replace working technology.',
      'Healthcare has no room for "move fast and break things" — when lives are at stake, verification must precede scale.',
    ],
    failure_reasons: [
      { category: 'Fraud', description: 'Core technology never worked as claimed. Company deliberately misled investors, partners, and patients.', severity: 'Critical' },
      { category: 'Execution', description: 'Attempted to solve an extraordinarily complex scientific problem while simultaneously scaling commercially.', severity: 'Critical' },
      { category: 'Team', description: 'Toxic culture of secrecy and fear. Employees who raised concerns were threatened and silenced.', severity: 'Major' },
      { category: 'Market', description: 'Existing blood testing infrastructure, while imperfect, had decades of validated accuracy.', severity: 'Contributing' },
    ],
    timeline: [
      { date: '2003', event: 'Elizabeth Holmes founds Theranos at age 19' },
      { date: '2010', event: 'Raises significant venture funding, begins Walgreens partnership talks' },
      { date: '2013', event: 'Walgreens partnership launches — Theranos wellness centers in stores' },
      { date: '2014', event: 'Valuation reaches $9 billion — Holmes named youngest self-made billionaire' },
      { date: 'Oct 2015', event: 'WSJ publishes John Carreyrou\'s explosive investigation' },
      { date: '2016', event: 'CMS revokes Theranos lab certification, Walgreens terminates partnership' },
      { date: 'Jun 2018', event: 'Holmes indicted on federal fraud charges' },
      { date: 'Sep 2018', event: 'Theranos officially dissolves' },
    ],
    is_published: true,
    views: 28340,
    primary_cause: 'Fraud / Execution',
    lessons_rating: 5,
  },
  {
    id: '3',
    slug: 'vine',
    name: 'Vine',
    country: 'United States',
    country_code: 'US',
    sector: 'Social',
    founded_year: 2012,
    closed_year: 2017,
    amount_raised: 0,
    team_size: 40,
    investors: 'Twitter (acquired pre-launch for ~$30M)',
    story: `Vine was a short-form video platform that let users create and share 6-second looping videos. Acquired by Twitter before it even launched, Vine became a cultural phenomenon — spawning viral memes, launching careers (Logan Paul, Lele Pons, King Bach), and pioneering the format that TikTok would later perfect.

At its peak, Vine had 200 million monthly active users and had fundamentally changed internet culture. But Twitter struggled to monetize the platform and failed to give Vine's biggest creators a way to earn money. When Instagram launched 15-second video in 2013 and YouTube invested heavily in creator monetization, Vine's top talent began migrating.

By 2016, many of Vine's biggest stars had left for platforms that paid them. A group of top Vine creators reportedly approached the company with a proposal to stay if they were each paid $1.2 million — Vine declined. In October 2016, Twitter announced Vine would be shut down. The platform that invented short-form video died because it forgot that creators need to eat.`,
    key_lessons: [
      'If your users ARE your product, you must pay them first — creator monetization isn\'t optional, it\'s existential.',
      'First-mover advantage means nothing without sustained investment — Vine invented the format TikTok now dominates.',
      'Parent company neglect kills acquisitions — Twitter never gave Vine the resources or autonomy it needed to compete.',
    ],
    failure_reasons: [
      { category: 'Competition', description: 'Instagram launched video features in 2013, YouTube invested in creator programs — both offered what Vine wouldn\'t.', severity: 'Critical' },
      { category: 'Execution', description: 'Failed to build creator monetization tools. Refused to pay top creators when they asked.', severity: 'Critical' },
      { category: 'Funding', description: 'As a Twitter subsidiary, Vine was resource-starved and couldn\'t invest in growth or features.', severity: 'Major' },
      { category: 'Product', description: 'Rigid 6-second format became limiting. Never evolved the core product to match user needs.', severity: 'Major' },
      { category: 'Team', description: 'Leadership turnover within Twitter meant Vine lacked consistent strategic direction.', severity: 'Contributing' },
    ],
    timeline: [
      { date: 'Jun 2012', event: 'Vine founded by Dom Hofmann, Rus Yusupov, and Colin Kroll' },
      { date: 'Oct 2012', event: 'Twitter acquires Vine for ~$30 million before launch' },
      { date: 'Jan 2013', event: 'Vine launches on iOS, quickly tops App Store charts' },
      { date: 'Jun 2013', event: 'Instagram launches 15-second video — direct competition begins' },
      { date: '2014', event: 'Vine peaks at 200M monthly active users' },
      { date: '2015', event: 'Top creators begin migrating to YouTube and Instagram' },
      { date: 'Oct 2016', event: 'Twitter announces Vine will be discontinued' },
      { date: 'Jan 2017', event: 'Vine officially shuts down, replaced by Vine Camera archive app' },
    ],
    is_published: true,
    views: 19870,
    primary_cause: 'Competition + Execution',
    lessons_rating: 4,
  },
];

export const sectors = ['SaaS', 'Fintech', 'Marketplace', 'Hardware', 'Consumer', 'HealthTech', 'EdTech', 'Crypto', 'Streaming', 'Social', 'Other'] as const;
export const failureCategories = ['Product', 'Market', 'Team', 'Timing', 'Competition', 'Execution', 'Funding', 'Fraud'] as const;
export const countries = ['United States'] as const;

export function formatAmount(amount: number): string {
  if (amount === 0) return '$0';
  if (amount >= 1_000_000_000) return `$${(amount / 1_000_000_000).toFixed(2)}B`;
  if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(0)}M`;
  if (amount >= 1_000) return `$${(amount / 1_000).toFixed(0)}K`;
  return `$${amount}`;
}

export function getCountryFlag(code: string): string {
  const codePoints = code
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}
