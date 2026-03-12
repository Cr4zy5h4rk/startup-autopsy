import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { formatAmount } from '@/data/startups';
import { useStartups } from '@/hooks/use-startups';

const Stats = () => {
  const { data: startups = [], isLoading } = useStartups();

  const sectorData = Object.entries(
    startups.reduce((acc, s) => { acc[s.sector] = (acc[s.sector] || 0) + 1; return acc; }, {} as Record<string, number>)
  ).map(([name, value]) => ({ name, value }));

  const yearData = Object.entries(
    startups.reduce((acc, s) => { acc[s.closed_year] = (acc[s.closed_year] || 0) + 1; return acc; }, {} as Record<number, number>)
  ).map(([year, count]) => ({ year, count })).sort((a, b) => Number(a.year) - Number(b.year));

  const causeCount: Record<string, number> = {};
  startups.forEach(s => {
    s.failure_reasons.filter(r => r.severity === 'Critical').forEach(r => {
      causeCount[r.category] = (causeCount[r.category] || 0) + 1;
    });
  });
  const causeData = Object.entries(causeCount).map(([name, value]) => ({ name, value }));

  const mostFunded = [...startups].sort((a, b) => b.amount_raised - a.amount_raised).slice(0, 5);
  const avgRunway = startups.length ? (startups.reduce((sum, s) => sum + (s.closed_year - s.founded_year), 0) / startups.length).toFixed(1) : '0';

  const COLORS = ['hsl(357, 78%, 59%)', 'hsl(25, 95%, 53%)', 'hsl(45, 93%, 47%)', 'hsl(210, 100%, 56%)', 'hsl(160, 84%, 39%)', 'hsl(270, 67%, 58%)'];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="rounded border border-border bg-card px-3 py-2 font-mono text-xs shadow-lg">
        <p className="text-foreground">{label || payload[0].name}: {payload[0].value}</p>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="font-mono text-sm text-muted-foreground">Loading stats...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="font-serif text-3xl font-bold md:text-4xl">The Graveyard by the Numbers</h1>
        <p className="mt-2 font-mono text-sm text-muted-foreground">Patterns emerge from the wreckage.</p>
      </motion.div>

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: 'Total Failures', value: startups.length.toString() },
          { label: 'Total $ Burned', value: formatAmount(startups.reduce((s, x) => s + x.amount_raised, 0)) },
          { label: 'Avg Runway', value: `${avgRunway} years` },
          { label: 'Sectors Affected', value: new Set(startups.map(s => s.sector)).size.toString() },
        ].map(stat => (
          <div key={stat.label} className="rounded-lg border border-border bg-card p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{stat.label}</p>
            <p className="mt-1 font-serif text-2xl font-bold text-primary">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-6">
          <h3 className="mb-6 font-serif text-lg font-bold">Failures by Sector</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={sectorData}>
              <XAxis dataKey="name" tick={{ fill: 'hsl(40, 10%, 55%)', fontSize: 11, fontFamily: 'JetBrains Mono' }} />
              <YAxis tick={{ fill: 'hsl(40, 10%, 55%)', fontSize: 11, fontFamily: 'JetBrains Mono' }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" fill="hsl(357, 78%, 59%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <h3 className="mb-6 font-serif text-lg font-bold">Critical Failure Causes</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={causeData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, value }) => `${name} (${value})`} labelLine={false}>
                {causeData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <h3 className="mb-6 font-serif text-lg font-bold">Failures by Year</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={yearData}>
              <XAxis dataKey="year" tick={{ fill: 'hsl(40, 10%, 55%)', fontSize: 11, fontFamily: 'JetBrains Mono' }} />
              <YAxis tick={{ fill: 'hsl(40, 10%, 55%)', fontSize: 11, fontFamily: 'JetBrains Mono' }} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="count" stroke="hsl(357, 78%, 59%)" strokeWidth={2} dot={{ fill: 'hsl(357, 78%, 59%)', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <h3 className="mb-6 font-serif text-lg font-bold">Most Funded Failures</h3>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">The sad leaderboard</p>
          <div className="space-y-3">
            {mostFunded.map((s, i) => (
              <div key={s.id} className="flex items-center justify-between rounded border border-border px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-primary">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-serif font-semibold">{s.name}</span>
                </div>
                <span className="font-mono text-sm font-bold text-primary">{formatAmount(s.amount_raised)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
