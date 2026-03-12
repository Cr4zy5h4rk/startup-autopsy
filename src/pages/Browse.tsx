import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Star } from 'lucide-react';
import { Input } from '@/components/ui/input';
import FilterBar from '@/components/FilterBar';
import SectorTag from '@/components/SectorTag';
import { startups, formatAmount, getCountryFlag } from '@/data/startups';

const Browse = () => {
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
    if (sectorFilter !== 'all') result = result.filter(s => s.sector === sectorFilter);
    if (causeFilter !== 'all') result = result.filter(s => s.failure_reasons.some(r => r.category === causeFilter));

    switch (sortBy) {
      case 'funded': result.sort((a, b) => b.amount_raised - a.amount_raised); break;
      case 'viewed': result.sort((a, b) => b.views - a.views); break;
      default: result.sort((a, b) => b.closed_year - a.closed_year);
    }
    return result;
  }, [search, sectorFilter, causeFilter, sortBy]);

  return (
    <div className="container mx-auto px-4 py-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="font-serif text-3xl font-bold md:text-4xl">Browse the Graveyard</h1>
        <p className="mt-2 font-mono text-sm text-muted-foreground">
          Full catalog of startup failures. Filter, sort, learn.
        </p>
      </motion.div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search startups..."
            className="h-10 border-border bg-card pl-10 font-mono text-sm"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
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

      <p className="mt-4 font-mono text-xs text-muted-foreground">
        {filtered.length} result{filtered.length !== 1 ? 's' : ''}
      </p>

      {/* Table */}
      <div className="mt-6 overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border bg-secondary/50">
              {['Name', 'Sector', 'Country', 'Year', 'Raised', 'Primary Cause', 'Rating'].map(h => (
                <th key={h} className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(s => (
              <tr key={s.id} className="border-b border-border transition-colors hover:bg-card">
                <td className="px-4 py-3">
                  <Link to={`/startup/${s.slug}`} className="font-serif font-semibold transition-colors hover:text-primary">
                    {s.name}
                  </Link>
                </td>
                <td className="px-4 py-3"><SectorTag sector={s.sector} /></td>
                <td className="px-4 py-3 font-mono text-sm">{getCountryFlag(s.country_code)}</td>
                <td className="px-4 py-3 font-mono text-sm">{s.founded_year}–{s.closed_year}</td>
                <td className="px-4 py-3 font-mono text-sm font-semibold text-primary">{formatAmount(s.amount_raised)}</td>
                <td className="px-4 py-3 text-sm text-secondary-foreground/80">{s.primary_cause}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-3 w-3 ${i < s.lessons_rating ? 'fill-primary text-primary' : 'text-muted-foreground/30'}`} />
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <div className="py-20 text-center">
          <p className="font-serif text-xl text-muted-foreground">No results found.</p>
        </div>
      )}
    </div>
  );
};

export default Browse;
