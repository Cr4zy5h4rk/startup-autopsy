import { Severity } from '@/types/startup';

const severityStyles: Record<Severity, string> = {
  Critical: 'bg-severity-critical/15 text-severity-critical border-severity-critical/30',
  Major: 'bg-severity-major/15 text-severity-major border-severity-major/30',
  Contributing: 'bg-severity-contributing/15 text-severity-contributing border-severity-contributing/30',
};

const SeverityBadge = ({ severity }: { severity: Severity }) => (
  <span className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${severityStyles[severity]}`}>
    {severity}
  </span>
);

export default SeverityBadge;
