import { Phone } from "lucide-react";

const StickyCallButton = () => (
  <a
    href="tel:+19096230033"
    aria-label="Call USA Plumbing 24/7"
    className="fixed bottom-5 right-5 z-40 sm:hidden h-14 w-14 rounded-full bg-accent text-accent-foreground grid place-items-center shadow-accent animate-pulse-ring"
  >
    <Phone className="h-6 w-6" />
  </a>
);

export default StickyCallButton;
