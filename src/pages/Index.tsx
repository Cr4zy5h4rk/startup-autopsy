import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Skull } from 'lucide-react';
import { Input } from '@/components/ui/input';
import StartupCard from '@/components/StartupCard';
import FilterBar from '@/components/FilterBar';
import { startups } from '@/data/startups';

const Index = () => {
  const [search, setSearch] = useState('');
  const [sectorFilter, setSectorFilter] = useState('all');
  const [causeFilter, setCauseFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const filtered = useMemo(() => {
    let result = startups.filter(s => s.is_published);

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(s => s.name.toLowerCase().includes(q));
    }
    if (sectorFilter !== 'all') {
      result = result.filter(s => s.sector === sectorFilter);
    }
    if (causeFilter !== 'all') {
      result = result.filter(s => s.failure_reasons.some(r => r.category === causeFilter));
    }

    switch (sortBy) {
      case 'funded': result.sort((a, b) => b.amount_raised - a.amount_raised); break;
      case 'viewed': result.sort((a, b) => b.views - a.views); break;
      default: result.sort((a, b) => b.closed_year - a.closed_year);
    }

    return result;
  }, [search, sectorFilter, causeFilter, sortBy]);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center px-4 pb-16 pt-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Skull className="mx-auto mb-6 h-12 w-12 text-primary" />
          <h1 className="mx-auto max-w-3xl font-serif text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Every failure has a reason.{' '}
            <span className="text-primary">Most of them were avoidable.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            A structured database of startup post-mortems. Search, filter, and learn
            from the mistakes that cost billions.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          className="mt-10 w-full max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search dead startups..."
              className="h-12 border-border bg-card pl-10 font-mono text-sm placeholder:text-muted-foreground/50"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </motion.div>
      </section>

      {/* Filters + Grid */}
      <section className="container mx-auto px-4 pb-20">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-2xl font-bold">The Graveyard</h2>
            <p className="mt-1 font-mono text-xs text-muted-foreground">
              {filtered.length} startup{filtered.length !== 1 ? 's' : ''} found
            </p>
          </div>
          <FilterBar
            sectorFilter={sectorFilter}
            setSectorFilter={setSectorFilter}
            causeFilter={causeFilter}
            setCauseFilter={setCauseFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((startup, i) => (
            <StartupCard key={startup.id} startup={startup} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <p className="font-serif text-xl text-muted-foreground">No failures match your search.</p>
            <p className="mt-2 font-mono text-sm text-muted-foreground/60">Try different filters.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Index;
