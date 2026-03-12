import { TimelineEvent } from '@/types/startup';

const StartupTimeline = ({ events }: { events: TimelineEvent[] }) => (
  <div className="relative ml-4 border-l border-primary/30 pl-6">
    {events.map((event, i) => (
      <div key={i} className="relative mb-6 last:mb-0">
        <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-primary bg-background" />
        <p className="font-mono text-xs font-semibold text-primary">{event.date}</p>
        <p className="mt-1 text-sm text-secondary-foreground/80">{event.event}</p>
      </div>
    ))}
  </div>
);

export default StartupTimeline;
