import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Copy, Clock, Users, DollarSign, Building } from 'lucide-react';
import { formatAmount, getCountryFlag } from '@/data/startups';
import { useStartupBySlug, useStartups } from '@/hooks/use-startups';
import SectorTag from '@/components/SectorTag';
import SeverityBadge from '@/components/SeverityBadge';
import StartupTimeline from '@/components/StartupTimeline';
import StartupCard from '@/components/StartupCard';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const StartupDetail = () => {
  const { slug } = useParams();
  const { data: startup, isLoading } = useStartupBySlug(slug);
  const { data: allStartups = [] } = useStartups();

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="font-mono text-sm text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!startup) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <p className="font-serif text-2xl">Startup not found</p>
          <Link to="/" className="mt-4 inline-block font-mono text-sm text-primary hover:underline">
            ← Back to graveyard
          </Link>
        </div>
      </div>
    );
  }

  const related = allStartups.filter(s => s.id !== startup.id && s.sector === startup.sector);

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard');
  };

  const stats = [
    { icon: DollarSign, label: 'Raised', value: formatAmount(startup.amount_raised) },
    { icon: Users, label: 'Team Size', value: startup.team_size.toString() },
    { icon: Clock, label: 'Years Active', value: `${startup.closed_year - startup.founded_year}` },
    { icon: Building, label: 'Investors', value: startup.investors.split(',').length.toString() },
  ];

  return (
    <motion.div className="container mx-auto max-w-4xl px-4 py-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <Link to="/" className="mb-8 inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back
      </Link>

      <div className="mb-8 flex items-start justify-between">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-secondary font-serif text-2xl font-bold">
              {startup.name[0]}
            </div>
            <div>
              <h1 className="font-serif text-3xl font-bold md:text-4xl">{startup.name}</h1>
              <p className="mt-1 font-mono text-sm text-muted-foreground">
                {startup.founded_year} → {startup.closed_year} · {getCountryFlag(startup.country_code)} {startup.country}
              </p>
            </div>
          </div>
          <SectorTag sector={startup.sector} />
        </div>
        <Button variant="outline" size="sm" onClick={copyLink} className="font-mono text-xs">
          <Copy className="mr-1.5 h-3 w-3" /> Copy Link
        </Button>
      </div>

      <div className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map(stat => (
          <div key={stat.label} className="rounded-lg border border-border bg-card p-4">
            <stat.icon className="mb-2 h-4 w-4 text-primary" />
            <p className="font-mono text-xs text-muted-foreground">{stat.label}</p>
            <p className="font-mono text-lg font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      <section className="mb-12">
        <h2 className="mb-4 font-serif text-2xl font-bold">The Story</h2>
        {startup.story.split('\n\n').map((para, i) => (
          <p key={i} className="mb-4 text-sm leading-relaxed text-secondary-foreground/80">{para}</p>
        ))}
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-serif text-2xl font-bold">Real Reasons They Failed</h2>
        <div className="space-y-4">
          {startup.failure_reasons.map((reason, i) => (
            <div key={i} className="rounded-lg border border-border bg-card p-4">
              <div className="mb-2 flex items-center gap-3">
                <span className="font-mono text-sm font-semibold text-foreground">{reason.category}</span>
                <SeverityBadge severity={reason.severity} />
              </div>
              <p className="text-sm text-secondary-foreground/80">{reason.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 font-serif text-2xl font-bold">Key Lessons</h2>
        <div className="space-y-3">
          {startup.key_lessons.map((lesson, i) => (
            <div key={i} className="flex gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
              <span className="font-mono text-sm font-bold text-primary">{String(i + 1).padStart(2, '0')}</span>
              <p className="text-sm leading-relaxed text-secondary-foreground/90">{lesson}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-6 font-serif text-2xl font-bold">Timeline</h2>
        <StartupTimeline events={startup.timeline} />
      </section>

      {related.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-6 font-serif text-2xl font-bold">Related Failures</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {related.map((s, i) => (
              <StartupCard key={s.id} startup={s} index={i} />
            ))}
          </div>
        </section>
      )}
    </motion.div>
  );
};

export default StartupDetail;
