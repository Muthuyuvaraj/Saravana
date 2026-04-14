import { Heart } from 'lucide-react';

const Footer = () => (
  <footer className="py-8 border-t border-border">
    <div className="container mx-auto px-4 text-center">
      <p className="font-heading text-sm text-gradient font-bold mb-2">Saravanakumar Jayakumar</p>
      <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
        Built with <Heart className="w-3 h-3 text-primary" /> © {new Date().getFullYear()}
      </p>
    </div>
  </footer>
);

export default Footer;
