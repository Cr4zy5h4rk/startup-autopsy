import { sectors, failureCategories } from '@/data/startups';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface FilterBarProps {
  sectorFilter: string;
  setSectorFilter: (v: string) => void;
  causeFilter: string;
  setCauseFilter: (v: string) => void;
  sortBy: string;
  setSortBy: (v: string) => void;
}

const FilterBar = ({ sectorFilter, setSectorFilter, causeFilter, setCauseFilter, sortBy, setSortBy }: FilterBarProps) => (
  <div className="flex flex-wrap items-center gap-3">
    <Select value={sectorFilter} onValueChange={setSectorFilter}>
      <SelectTrigger className="w-[150px] border-border bg-card font-mono text-xs">
        <SelectValue placeholder="Sector" />
      </SelectTrigger>
      <SelectContent className="bg-card">
        <SelectItem value="all">All Sectors</SelectItem>
        {sectors.map(s => (
          <SelectItem key={s} value={s}>{s}</SelectItem>
        ))}
      </SelectContent>
    </Select>

    <Select value={causeFilter} onValueChange={setCauseFilter}>
      <SelectTrigger className="w-[160px] border-border bg-card font-mono text-xs">
        <SelectValue placeholder="Failure Reason" />
      </SelectTrigger>
      <SelectContent className="bg-card">
        <SelectItem value="all">All Reasons</SelectItem>
        {failureCategories.map(c => (
          <SelectItem key={c} value={c}>{c}</SelectItem>
        ))}
      </SelectContent>
    </Select>

    <Select value={sortBy} onValueChange={setSortBy}>
      <SelectTrigger className="w-[160px] border-border bg-card font-mono text-xs">
        <SelectValue placeholder="Sort by" />
      </SelectTrigger>
      <SelectContent className="bg-card">
        <SelectItem value="recent">Most Recent</SelectItem>
        <SelectItem value="funded">Most Funded</SelectItem>
        <SelectItem value="viewed">Most Viewed</SelectItem>
      </SelectContent>
    </Select>
  </div>
);

export default FilterBar;
