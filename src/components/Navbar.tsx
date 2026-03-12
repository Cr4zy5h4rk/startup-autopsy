import { Link, useLocation } from 'react-router-dom';
import { Skull } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <Skull className="h-6 w-6 text-primary" />
          <span className="font-serif text-lg font-bold tracking-tight">WhyDidTheyFail</span>
        </Link>

        <div className="flex items-center gap-8">
          <Link
            to="/browse"
            className={`font-mono text-sm tracking-wide transition-colors hover:text-primary ${
              isActive('/browse') ? 'text-primary' : 'text-muted-foreground'
            }`}
          >
            Browse
          </Link>
          <Link
            to="/stats"
            className={`font-mono text-sm tracking-wide transition-colors hover:text-primary ${
              isActive('/stats') ? 'text-primary' : 'text-muted-foreground'
            }`}
          >
            Stats
          </Link>
          <span className="cursor-not-allowed font-mono text-sm tracking-wide text-muted-foreground/40">
            Submit a Failure
            <span className="ml-1.5 rounded border border-border px-1.5 py-0.5 text-[10px] uppercase">
              Soon
            </span>
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
