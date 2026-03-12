import { Skull } from 'lucide-react';

const Footer = () => (
  <footer className="border-t border-border py-8">
    <div className="container mx-auto flex flex-col items-center gap-3 px-4 text-center">
      <Skull className="h-5 w-5 text-primary/60" />
      <p className="font-serif text-sm italic text-muted-foreground">
        "Every failure has a reason. Most of them were avoidable."
      </p>
      <p className="font-mono text-xs text-muted-foreground/60">
        Built for founders who learn from others' mistakes
      </p>
    </div>
  </footer>
);

export default Footer;
