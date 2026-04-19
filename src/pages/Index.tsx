import { useEffect } from "react";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import Services from "@/components/site/Services";
import WhyUs from "@/components/site/WhyUs";
import Reviews from "@/components/site/Reviews";
import QuoteCTA from "@/components/site/QuoteCTA";
import Footer from "@/components/site/Footer";
import StickyCallButton from "@/components/site/StickyCallButton";

const Index = () => {
  useEffect(() => {
    document.title = "USA Plumbing Services Inc | 24/7 Plumber in Pomona, CA";

    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setMeta(
      "description",
      "5-star rated 24/7 plumber in Pomona, CA. Drain cleaning, slab leak detection, water heaters, pipe repair. Licensed & insured. Call (909) 623-0033."
    );

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", window.location.origin + "/");

    const ldId = "ld-localbusiness";
    document.getElementById(ldId)?.remove();
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.id = ldId;
    ld.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Plumber",
      name: "USA Plumbing Services Inc",
      image: window.location.origin + "/og-image.jpg",
      telephone: "+1-909-623-0033",
      url: window.location.origin + "/",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pomona",
        addressRegion: "CA",
        postalCode: "91766",
        addressCountry: "US",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: "25",
      },
    });
    document.head.appendChild(ld);
  }, []);

  return (
    <main>
      <Header />
      <Hero />
      <Services />
      <WhyUs />
      <Reviews />
      <QuoteCTA />
      <Footer />
      <StickyCallButton />
    </main>
  );
};

export default Index;
 1ceerr443