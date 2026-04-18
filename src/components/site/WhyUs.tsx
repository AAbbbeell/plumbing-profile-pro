import { Award, Clock3, DollarSign, ThumbsUp } from "lucide-react";

const items = [
  { icon: Clock3, stat: "24/7", label: "Emergency response — day, night, weekends, holidays." },
  { icon: Award, stat: "5.0★", label: "Perfect Google rating from Pomona homeowners." },
  { icon: DollarSign, stat: "$0", label: "Upfront, honest pricing. No surprise add-ons, ever." },
  { icon: ThumbsUp, stat: "100%", label: "Workmanship guarantee on every repair we make." },
];

const WhyUs = () => {
  return (
    <section id="why" className="py-20 md:py-28 bg-surface-dark text-surface-dark-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_20%_20%,hsl(var(--accent)/0.4),transparent_45%),radial-gradient(circle_at_80%_70%,hsl(var(--primary-glow)/0.6),transparent_50%)]" />
      <div className="container relative">
        <div className="max-w-2xl">
          <span className="text-accent font-semibold text-sm uppercase tracking-[0.2em]">
            Why choose us
          </span>
          <h2 className="mt-3 font-display font-black uppercase text-4xl md:text-5xl lg:text-6xl text-balance">
            Pomona trusts USA Plumbing.
          </h2>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map(({ icon: Icon, stat, label }) => (
            <div
              key={stat}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur hover:bg-white/10 transition-smooth"
            >
              <Icon className="h-7 w-7 text-accent" />
              <div className="mt-4 font-display font-black text-5xl text-white">
                {stat}
              </div>
              <p className="mt-2 text-white/70 text-sm leading-relaxed">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
