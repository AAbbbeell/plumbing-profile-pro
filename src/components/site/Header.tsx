import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

const links = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why" },
  { label: "Reviews", href: "#reviews" },
  { label: "Quote", href: "#quote" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-smooth ${
        scrolled
          ? "bg-background/95 backdrop-blur shadow-card"
          : "bg-transparent"
      }`}
    >
      <div className="container flex h-16 md:h-20 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="h-10 w-10 rounded-lg bg-gradient-accent grid place-items-center shadow-accent group-hover:scale-105 transition-spring">
            <span className="font-display font-black text-accent-foreground text-lg">U</span>
          </div>
          <div className="leading-tight">
            <div className={`font-display font-extrabold text-lg md:text-xl ${scrolled ? "text-primary" : "text-white"}`}>
              USA PLUMBING
            </div>
            <div className={`text-[10px] uppercase tracking-[0.2em] ${scrolled ? "text-muted-foreground" : "text-white/70"}`}>
              Services Inc · Pomona
            </div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-smooth hover:text-accent ${
                scrolled ? "text-foreground" : "text-white/90"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild variant="emergency" size="default" className="hidden sm:inline-flex">
            <a href="tel:+19096230033">
              <Phone className="h-4 w-4" />
              (909) 623-0033
            </a>
          </Button>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className={`lg:hidden p-2 rounded-md ${scrolled ? "text-foreground" : "text-white"}`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-background border-t border-border shadow-card">
          <nav className="container py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-md text-foreground hover:bg-secondary font-medium"
              >
                {l.label}
              </a>
            ))}
            <Button asChild variant="emergency" className="mt-2 sm:hidden">
              <a href="tel:+19096230033">
                <Phone className="h-4 w-4" /> (909) 623-0033
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
