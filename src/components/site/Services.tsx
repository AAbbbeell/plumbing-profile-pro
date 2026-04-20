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
  {
    icon: Droplets,
    title: "Drain Cleaning",
    desc: "No matter what kind of drain may be clogged in your home or business, USA Plumbing Service can clear it. Our plumbers are always careful not to damage your plumbing fixtures during the cleaning and we can also provide tips to help keep drain problems from recurring.",
  },
  {
    icon: Search,
    title: "Slab Leak Detection",
    desc: "Don't let a hidden slab leak raise your water bills and damage your home or business! USA Plumbing Service uses the latest leak detection technology to pinpoint slab leaks so that we can repair them in a minimally invasive yet highly effective manner.",
  },
  {
    icon: Flame,
    title: "Water Heater Service & Repairs",
    desc: "USA Plumbing Service can help keep your water heater delivering a reliable supply of hot water with expert repairs as well as preventative maintenance services. We work on all kinds of gas and electric water heaters including tankless water heaters.",
  },
  {
    icon: Trash2,
    title: "Garbage Disposal Service & Installations",
    desc: "Keep your kitchen sink cleaner & fresher and help eliminate food waste related drainage issues with our garbage disposal repair & installation services. We work on all makes and models of garbage disposals.",
  },
  {
    icon: Bath,
    title: "Leaky Toilets",
    desc: "Whether your toilet has an internal leak that makes it run constantly or an external leak that is damaging your flooring, USA Plumbing Service can help. We provide all kinds of toilet repairs in a fast and affordable manner.",
  },
  {
    icon: ShowerHead,
    title: "Sinks & Faucets",
    desc: "Don't let a dripping sink drive you nuts! One simple call to USA Plumbing Service can fix it at an affordable price. We also provide installation and remodeling services for bathroom, kitchen, laundry room, and utility room sinks as well as outdoor faucets.",
  },
  {
    icon: Wrench,
    title: "Bathtubs & Showers",
    desc: "At USA Plumbing, we can solve any kind of plumbing problem you might have with your bathtub or shower, from clogged drains to leaky pipes or broken faucets. We can even help with outdated or ugly fixtures by installing new ones as part of a remodel.",
  },
  {
    icon: PipetteIcon,
    title: "Pipe Repair",
    desc: "Whether you have a small leak or a completely broken pipe, USA Plumbing Service can repair it. We offer expert leak detection and repair services for water pipes, sewer pipes, and gas pipes. We will offer you the best possible price and provide a reliable repair.",
  },
  {
    icon: ShieldAlert,
    title: "Backflow Prevention",
    desc: "We install & service all of the backflow prevention devices required to ensure that contaminated water never enters your property's fresh water supply lines. We'll help make sure your plumbing meets local code standards for backflow prevention to give you peace of mind about your water supply.",
  },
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
