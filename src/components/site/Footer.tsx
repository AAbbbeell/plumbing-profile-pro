import { Phone, MapPin, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-surface-dark text-surface-dark-foreground py-12">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="h-10 w-10 rounded-lg bg-gradient-accent grid place-items-center shadow-accent">
                <span className="font-display font-black text-accent-foreground text-lg">U</span>
              </div>
              <div>
                <div className="font-display font-extrabold text-lg">USA PLUMBING</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/60">Services Inc</div>
              </div>
            </div>
            <p className="mt-4 text-white/65 text-sm leading-relaxed max-w-xs">
              Licensed, insured, 5-star plumbing service for Pomona and the surrounding San Gabriel Valley.
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <div className="font-display font-bold uppercase text-accent text-xs tracking-[0.2em]">Contact</div>
            <a href="tel:+19096230033" className="flex items-center gap-2 hover:text-accent transition-smooth">
              <Phone className="h-4 w-4 text-accent" /> (909) 623-0033
            </a>
            <div className="flex items-center gap-2 text-white/75">
              <MapPin className="h-4 w-4 text-accent" /> Pomona, CA 91766
            </div>
            <div className="flex items-center gap-2 text-white/75">
              <Clock className="h-4 w-4 text-accent" /> Open 24 hours · 7 days
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <div className="font-display font-bold uppercase text-accent text-xs tracking-[0.2em]">Services</div>
            <ul className="grid grid-cols-2 gap-y-2 text-white/75">
              <li>Drain Cleaning</li>
              <li>Pipe Repair</li>
              <li>Slab Leaks</li>
              <li>Water Heaters</li>
              <li>Toilets</li>
              <li>Faucets</li>
              <li>Backflow</li>
              <li>Disposals</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between gap-3 text-xs text-white/50">
          <div>© {new Date().getFullYear()} USA Plumbing Services Inc. All rights reserved.</div>
          <div>Licensed & Insured · CA</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
