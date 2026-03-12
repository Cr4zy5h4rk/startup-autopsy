import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Startup } from '@/types/startup';
import { formatAmount, getCountryFlag } from '@/data/startups';
import SectorTag from './SectorTag';

const StartupCard = ({ startup, index = 0 }: { startup: Startup; index?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: index * 0.1 }}
  >
    <Link to={`/startup/${startup.slug}`}>
      <div className="group relative rounded-lg border border-border bg-card p-5 transition-all duration-300 hover:border-primary/40 hover:glow-red">
        <div className="mb-3 flex items-start justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-secondary font-serif text-lg font-bold text-foreground">
            {startup.name[0]}
          </div>
          <SectorTag sector={startup.sector} />
        </div>

        <h3 className="font-serif text-xl font-bold">{startup.name}</h3>

        <p className="mt-1 font-mono text-xs text-muted-foreground">
          {startup.founded_year} → {startup.closed_year} · {getCountryFlag(startup.country_code)}{' '}
        </p>

        <div className="mt-3 font-mono text-sm font-semibold text-primary">
          {formatAmount(startup.amount_raised)} raised
        </div>

        <p className="mt-3 text-sm leading-relaxed text-secondary-foreground/80">
          {startup.primary_cause}
        </p>

        <div className="mt-4 border-t border-border pt-3">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            {startup.views.toLocaleString()} views
          </p>
        </div>
      </div>
    </Link>
  </motion.div>
);

export default StartupCard;
