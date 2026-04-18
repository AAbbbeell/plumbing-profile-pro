import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Maria G.",
    location: "Pomona, CA",
    text: "Called at 11pm with a burst pipe and they were here in under an hour. Fixed it cleanly, fair price, and explained everything. The only plumber I'll call from now on.",
  },
  {
    name: "James R.",
    location: "Diamond Bar, CA",
    text: "Slab leak detection was spot-on. They saved us from tearing up half the house. Professional, on time, and the quote was exactly what they charged.",
  },
  {
    name: "Linda T.",
    location: "Chino, CA",
    text: "Replaced our water heater the same day we called. Crew was respectful, cleaned up after themselves, and the new tankless system works perfectly.",
  },
];

const Reviews = () => {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-background">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-accent font-semibold text-sm uppercase tracking-[0.2em]">
              Reviews
            </span>
            <h2 className="mt-3 font-display font-black uppercase text-4xl md:text-5xl lg:text-6xl text-primary text-balance">
              5 stars. Every time.
            </h2>
          </div>
          <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-secondary border border-border">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-accent text-accent" />
              ))}
            </div>
            <div className="text-sm">
              <div className="font-bold text-primary">5.0 / 5.0</div>
              <div className="text-muted-foreground text-xs">Verified Google Reviews</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <article
              key={r.name}
              className="relative p-7 rounded-2xl bg-card border border-border shadow-card hover:shadow-elegant transition-smooth"
            >
              <Quote className="h-8 w-8 text-accent/30 mb-2" />
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground leading-relaxed">"{r.text}"</p>
              <div className="mt-5 pt-5 border-t border-border">
                <div className="font-semibold text-primary">{r.name}</div>
                <div className="text-sm text-muted-foreground">{r.location}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
