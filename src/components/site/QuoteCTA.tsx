import { Phone, MapPin, Clock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const QuoteCTA = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
      toast({
        title: "Request received",
        description: "We'll call you back within 15 minutes during business hours.",
      });
    }, 700);
  };

  return (
    <section id="quote" className="py-20 md:py-28 bg-gradient-hero text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_85%_15%,hsl(var(--accent)/0.6),transparent_40%)]" />
      <div className="container relative grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <div>
          <span className="text-accent font-semibold text-sm uppercase tracking-[0.2em]">
            Get help now
          </span>
          <h2 className="mt-3 font-display font-black uppercase text-4xl md:text-5xl lg:text-6xl text-balance">
            Need a plumber? <span className="text-accent">Tell us what's wrong.</span>
          </h2>
          <p className="mt-5 text-white/75 text-lg leading-relaxed max-w-lg">
            Fastest response is by phone — we answer 24/7. Or send a quick request and we'll call you back.
          </p>

          <div className="mt-8 space-y-5">
            <a href="tel:+19096230033" className="flex items-center gap-4 group">
              <div className="h-12 w-12 rounded-xl bg-accent grid place-items-center animate-pulse-ring shrink-0">
                <Phone className="h-5 w-5 text-accent-foreground" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-white/60">Call 24/7</div>
                <div className="font-display font-bold text-2xl group-hover:text-accent transition-smooth">
                  (909) 623-0033
                </div>
              </div>
            </a>

            <div id="contact" className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-white/10 border border-white/20 grid place-items-center shrink-0">
                <MapPin className="h-5 w-5 text-accent" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-white/60">Service Area</div>
                <div className="font-semibold">Pomona, CA & San Gabriel Valley</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-white/10 border border-white/20 grid place-items-center shrink-0">
                <Clock className="h-5 w-5 text-accent" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-white/60">Hours</div>
                <div className="font-semibold">Open 24 Hours · 7 Days a Week</div>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="bg-white text-foreground rounded-2xl p-6 md:p-8 shadow-elegant"
        >
          <h3 className="font-display font-bold uppercase text-2xl text-primary">
            Request a free quote
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            We typically respond in under 15 minutes.
          </p>

          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" name="name" required placeholder="Jane Smith" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" name="phone" type="tel" required placeholder="(909) 555-0123" />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="email">Email (optional)</Label>
              <Input id="email" name="email" type="email" placeholder="you@example.com" />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="service">What do you need help with?</Label>
              <Textarea
                id="service"
                name="service"
                required
                rows={4}
                placeholder="Leaking pipe under the kitchen sink, water heater not working, etc."
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="hero"
            size="xl"
            className="mt-6 w-full"
            disabled={submitting}
          >
            <Mail className="h-5 w-5" />
            {submitting ? "Sending..." : "Send request"}
          </Button>
          <p className="mt-3 text-xs text-muted-foreground text-center">
            By submitting, you agree to be contacted about your request.
          </p>
        </form>
      </div>
    </section>
  );
};

export default QuoteCTA;
