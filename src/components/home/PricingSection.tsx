import PricingTiers from "@/components/PricingTiers";

const PricingSection = () => (
  <section className="py-24 bg-background relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-muted/30 to-background pointer-events-none" />
    <div className="container relative">
      <PricingTiers />

      <div className="mt-12 text-center max-w-3xl mx-auto">
        <p className="text-xs text-muted-foreground/80 leading-relaxed">
          * Prices reflect labor and standard materials installed in California. A site inspection may
          uncover the need for additional work such as removal of extra roofing layers, damaged decking
          replacement, or city-required upgrades. Permit projects add a $250 processing fee plus the
          actual city permit cost.
        </p>
        <p className="text-xs text-muted-foreground/70 mt-6 uppercase tracking-wider">
          Licensed · Bonded · Insured · License #1137510
        </p>
      </div>
    </div>
  </section>
);

export default PricingSection;
