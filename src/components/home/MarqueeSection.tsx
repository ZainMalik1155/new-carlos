import { Shield, Award, Clock, Star, CheckCircle, Hammer } from "lucide-react";

const items = [
  { icon: Shield, text: "Licensed · Bonded · Insured" },
  { icon: Award, text: "GAF Master Elite Certified" },
  { icon: Star, text: "5.0 Rated on Google" },
  { icon: Clock, text: "24/7 Emergency Service" },
  { icon: CheckCircle, text: "Free Inspections & Estimates" },
  { icon: Hammer, text: "10+ Years of Experience" },
  { icon: Shield, text: "Lifetime Workmanship Warranty" },
  { icon: Award, text: "500+ Roofs Completed" },
];

const MarqueeRow = () => (
  <div className="flex items-center gap-12 px-6 shrink-0">
    {items.map((it, i) => (
      <div key={i} className="flex items-center gap-3 shrink-0">
        <it.icon className="w-6 h-6 text-primary" />
        <span className="font-heading text-lg md:text-xl font-bold tracking-wide whitespace-nowrap">
          {it.text}
        </span>
        <span className="text-primary text-2xl">★</span>
      </div>
    ))}
  </div>
);

const MarqueeSection = () => (
  <section className="py-6 bg-secondary text-secondary-foreground border-y-4 border-primary overflow-hidden">
    <div className="flex animate-marquee whitespace-nowrap">
      <MarqueeRow />
      <MarqueeRow />
    </div>
  </section>
);

export default MarqueeSection;
