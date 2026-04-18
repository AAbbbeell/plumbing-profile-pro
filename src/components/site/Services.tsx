import {
  Droplets,
  Wrench,
  Flame,
  Trash2,
  Bath,
  ShowerHead,
  PipetteIcon,
  ShieldAlert,
  Search,
} from "lucide-react";

const services = [
  { icon: Droplets, title: "Drain Cleaning", desc: "Hydro-jet & rooter for stubborn clogs — kitchens, bathrooms, mainlines." },
  { icon: Search, title: "Slab Leak Detection", desc: "Pinpoint leaks under concrete with electronic detection — no guesswork." },
  { icon: Flame, title: "Water Heater Service", desc: "Repair, replacement, and tankless install for gas & electric heaters." },
  { icon: Trash2, title: "Garbage Disposal", desc: "Service, replacement, and new installs that won't jam or leak." },
  { icon: Bath, title: "Leaky Toilets", desc: "Running, leaking, or rocking toilets — diagnosed and fixed fast." },
  { icon: ShowerHead, title: "Sinks & Faucets", desc: "Drips, low pressure, full replacements with quality fixtures." },
  { icon: Wrench, title: "Bathtubs & Showers", desc: "Valve repair, conversions, and full bath plumbing upgrades." },
  { icon: PipetteIcon, title: "Pipe Repair", desc: "Copper, PEX, PVC — leak repair and full repipes done to code." },
  { icon: ShieldAlert, title: "Backflow Prevention", desc: "Testing, certification, and installation to keep your water safe." },
];

const Services = () => {
  return (
    <section id="services" className="py-20 md:py-28 bg-gradient-section">
      <div className="container">
        <div className="max-w-2xl mb-12 md:mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-[0.2em]">
            What we do
          </span>
          <h2 className="mt-3 font-display font-black uppercase text-4xl md:text-5xl lg:text-6xl text-primary text-balance">
            Full-service plumbing,<br />done the right way.
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Residential and commercial plumbing solutions across Pomona and the
            San Gabriel Valley. Every job backed by a satisfaction guarantee.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group relative p-7 rounded-2xl bg-card border border-border shadow-card hover:shadow-elegant hover:-translate-y-1 transition-spring overflow-hidden"
            >
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/5 group-hover:bg-accent/10 transition-smooth" />
              <div className="relative">
                <div className="h-12 w-12 rounded-xl bg-gradient-accent grid place-items-center shadow-accent">
                  <Icon className="h-6 w-6 text-accent-foreground" />
                </div>
                <h3 className="mt-5 font-display font-bold text-2xl uppercase text-primary">
                  {title}
                </h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
