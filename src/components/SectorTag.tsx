import { Sector } from '@/types/startup';

const sectorColorMap: Record<string, string> = {
  SaaS: 'bg-sector-saas/15 text-sector-saas',
  Fintech: 'bg-sector-fintech/15 text-sector-fintech',
  Marketplace: 'bg-sector-marketplace/15 text-sector-marketplace',
  Hardware: 'bg-sector-hardware/15 text-sector-hardware',
  Consumer: 'bg-sector-consumer/15 text-sector-consumer',
  HealthTech: 'bg-sector-healthtech/15 text-sector-healthtech',
  EdTech: 'bg-sector-edtech/15 text-sector-edtech',
  Crypto: 'bg-sector-crypto/15 text-sector-crypto',
  Streaming: 'bg-sector-consumer/15 text-sector-consumer',
  Social: 'bg-sector-marketplace/15 text-sector-marketplace',
  Other: 'bg-sector-other/15 text-sector-other',
};

const SectorTag = ({ sector }: { sector: Sector }) => (
  <span className={`inline-flex items-center rounded-sm px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider ${sectorColorMap[sector] || sectorColorMap.Other}`}>
    {sector}
  </span>
);

export default SectorTag;
