import { Phone, Clock, Star, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-plumber.jpg";

const Hero = () => {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-center overflow-hidden">
      <img
        src={heroImg}
        alt="Licensed USA Plumbing technician fixing copper pipes under a kitchen sink in Pomona"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-overlay" />
      <div className="absolute inset-0 bg-gradient-hero opacity-60 mix-blend-multiply" />

      <div className="container relative z-10 pt-28 pb-16 md:py-32">
        <div className="max-w-3xl animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/20 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span className="text-white/90 text-xs font-semibold uppercase tracking-wider">
              Open 24/7 · Pomona, CA
            </span>
          </div>

          <h1 className="font-display font-black text-white text-balance text-5xl sm:text-6xl md:text-7xl lg:text-8xl uppercase">
            Plumbing done <span className="text-accent">right.</span>
            <br />
            The first time.
          </h1>

          <p className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl leading-relaxed">
            Pomona's 5-star rated plumbers — fast, honest, and fully licensed.
            From burst pipes to slab leaks, we fix it today and stand behind every job.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Button asChild variant="hero" size="xl">
              <a href="tel:+19096230033">
                <Phone className="h-5 w-5" />
                Call (909) 623-0033
              </a>
            </Button>
            <Button asChild variant="outlineLight" size="xl">
              <a href="#quote">
                Get a free quote
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 max-w-xl">
            {[
              { icon: Star, label: "5.0 ★ Google" },
              { icon: Clock, label: "24/7 Service" },
              { icon: ShieldCheck, label: "Licensed & Insured" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-start gap-2">
                <Icon className="h-5 w-5 text-accent" />
                <span className="text-white/85 text-xs sm:text-sm font-semibold uppercase tracking-wide">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default Hero;
