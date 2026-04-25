import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export type RoofTypeId = "shingles" | "tiles" | "flat";

interface Tier {
  level: "Essential" | "Signature" | "Elite";
  price: string;
  priceNote: string;
  headline: string;
  paragraph: string;
  packageTitle: string;
  packageItems: string[];
  warrantyTitle: string;
  warrantyItems: string[];
}

interface RoofTypeData {
  id: RoofTypeId;
  label: string;
  tiers: [Tier, Tier, Tier];
}

const ROOF_TYPES: RoofTypeData[] = [
  {
    id: "shingles",
    label: "Shingles",
    tiers: [
      {
        level: "Essential",
        price: "$7.50",
        priceNote: "per sq. ft.",
        headline: "Reliable Protection, Affordable Price",
        paragraph:
          "Our Essential package offers a dependable, budget-conscious solution using trusted GAF or Owens Corning Cool Shingles. Includes tear-off, synthetic underlayment, and standard ventilation.",
        packageTitle: "Package Includes",
        packageItems: [
          "Complete tear-off",
          "Partial wood replacement",
          "Standard starter shingles",
          "GAF Timberline HDZ RS Reflector Series shingles",
          "Perimeter edge metal flashing",
          "New low-profile attic vents",
          "New plumbing flashing (including paint)",
          "Ridge cap shingles",
        ],
        warrantyTitle: "Standard Roofing Warranty",
        warrantyItems: [
          "10-year workmanship warranty",
          "Limited Lifetime Manufacturer Warranty",
          "Non-Transferable",
        ],
      },
      {
        level: "Signature",
        price: "$8.40",
        priceNote: "per sq. ft.",
        headline: "Full GAF System + Golden Pledge®",
        paragraph:
          "A full GAF-certified system with upgraded components including HDZ Reflector shingles, GAF underlayment, ridge vent, and O'hagin vents.",
        packageTitle: "Package Includes",
        packageItems: [
          "Complete tear-off",
          "Partial wood replacement",
          "GAF valleys leak barrier",
          "GAF synthetic underlayment",
          "GAF starter shingles",
          "GAF Timberline HDZ RS Reflector Series shingles",
          "Perimeter edge metal flashing",
          "New low-profile attic vents",
          "New plumbing flashing (including paint)",
          "GAF Cobra ridge vent",
          "GAF Timbercrest ridge cap shingles",
        ],
        warrantyTitle: "GAF Golden Pledge® Warranty",
        warrantyItems: [
          "25-year Golden Pledge® workmanship warranty",
          "50-year Golden Pledge® material warranty",
          "Transferable",
        ],
      },
      {
        level: "Elite",
        price: "$10.50",
        priceNote: "per sq. ft.",
        headline: "Designer Look with Maximum Protection",
        paragraph:
          "Includes everything in the Signature package plus GAF Grand Sequoia® shingles for a premium designer appearance with impact resistance.",
        packageTitle: "Package Includes",
        packageItems: [
          "Complete tear-off",
          "Partial wood replacement",
          "GAF valleys leak barrier",
          "GAF synthetic underlayment",
          "GAF starter shingles",
          "GAF Grand Sequoia® Designer shingles",
          "Perimeter edge metal flashing",
          "New low-profile attic vents",
          "New plumbing flashing (including paint)",
          "GAF Cobra ridge vent",
          "GAF Timbercrest ridge cap shingles",
        ],
        warrantyTitle: "GAF Golden Pledge® Warranty",
        warrantyItems: [
          "25-year Golden Pledge® workmanship warranty",
          "50-year Golden Pledge® material warranty",
          "Transferable",
        ],
      },
    ],
  },
  {
    id: "tiles",
    label: "Tiles",
    tiers: [
      {
        level: "Essential",
        price: "$7.90",
        priceNote: "per sq. ft.",
        headline: "Durable Concrete Tile System",
        paragraph:
          "Re-lay existing concrete tiles with all new underlayment and flashing — the most cost-effective way to extend the life of your tile roof.",
        packageTitle: "Package Includes",
        packageItems: [
          "Tile removal & re-lay",
          "Partial wood replacement",
          "Standard synthetic underlayment",
          "New perimeter flashing",
          "New plumbing & vent flashings",
          "Replace up to 5% broken tiles",
          "Color-matched mortar at hips/ridges",
        ],
        warrantyTitle: "Standard Roofing Warranty",
        warrantyItems: [
          "10-year workmanship warranty",
          "50-year tile manufacturer warranty",
          "Non-Transferable",
        ],
      },
      {
        level: "Signature",
        price: "$8.90",
        priceNote: "per sq. ft.",
        headline: "Premium Concrete with Upgraded System",
        paragraph:
          "Full premium concrete tile system with upgraded synthetic underlayment, ice & water shield in valleys, and lifetime tile warranty.",
        packageTitle: "Package Includes",
        packageItems: [
          "Tile removal & re-lay",
          "Partial wood replacement",
          "Premium synthetic underlayment",
          "Ice & water shield in valleys",
          "Upgraded perimeter flashing",
          "New plumbing & vent flashings",
          "Replace up to 10% broken tiles",
          "Boral or Eagle premium concrete tile",
        ],
        warrantyTitle: "Premium Tile Warranty",
        warrantyItems: [
          "15-year workmanship warranty",
          "Lifetime tile manufacturer warranty",
          "Transferable",
        ],
      },
      {
        level: "Elite",
        price: "$12.40",
        priceNote: "per sq. ft.",
        headline: "Authentic Clay Tile — Timeless Beauty",
        paragraph:
          "Genuine clay tile installation with custom color match, lifetime warranty, and the most authentic Spanish & Mediterranean look available.",
        packageTitle: "Package Includes",
        packageItems: [
          "Full tear-off & disposal",
          "Partial wood replacement",
          "Premium synthetic underlayment",
          "Ice & water shield in valleys",
          "Custom color match",
          "Authentic clay tile (US Tile / Santafé)",
          "Copper or upgraded metal flashing",
          "Hand-mortared hips & ridges",
        ],
        warrantyTitle: "Lifetime Clay Warranty",
        warrantyItems: [
          "20-year workmanship warranty",
          "Lifetime clay tile warranty",
          "Transferable",
        ],
      },
    ],
  },
  {
    id: "flat",
    label: "Flat",
    tiers: [
      {
        level: "Essential",
        price: "$7.40",
        priceNote: "per sq. ft.",
        headline: "Standard Modified Bitumen System",
        paragraph:
          "A reliable single-layer modified bitumen system — the workhorse of low-slope roofing. Includes standard reflective coating.",
        packageTitle: "Package Includes",
        packageItems: [
          "Tear-off of existing membrane",
          "Partial wood deck replacement",
          "Base sheet & cap sheet",
          "Standard reflective coating",
          "New perimeter & curb flashing",
          "New pipe boot flashings",
        ],
        warrantyTitle: "Standard Flat Roof Warranty",
        warrantyItems: [
          "10-year workmanship warranty",
          "Standard manufacturer warranty",
          "Non-Transferable",
        ],
      },
      {
        level: "Signature",
        price: "$8.40",
        priceNote: "per sq. ft.",
        headline: "TPO / PVC Single-Ply Membrane",
        paragraph:
          "Heat-welded single-ply TPO or PVC membrane with reflective white surface — modern, energy-efficient, and built to last.",
        packageTitle: "Package Includes",
        packageItems: [
          "Tear-off of existing membrane",
          "Partial wood deck replacement",
          "Cover board insulation",
          "60-mil TPO or PVC membrane",
          "Heat-welded seams",
          "New perimeter & curb flashing",
          "New pipe boot flashings",
        ],
        warrantyTitle: "TPO / PVC Warranty",
        warrantyItems: [
          "20-year workmanship warranty",
          "20-year manufacturer warranty",
          "Transferable",
        ],
      },
      {
        level: "Elite",
        price: "$8.60",
        priceNote: "per sq. ft.",
        headline: "Premium Cool Roof — Title 24 Compliant",
        paragraph:
          "Top-tier cool roof system that meets California Title 24 energy code with Energy Star rating and the highest reflectivity for maximum savings.",
        packageTitle: "Package Includes",
        packageItems: [
          "Tear-off of existing membrane",
          "Partial wood deck replacement",
          "Tapered cover board insulation",
          "80-mil reinforced TPO/PVC",
          "Heat-welded seams",
          "Title 24 compliant white reflective surface",
          "Energy Star rated system",
          "Upgraded perimeter & curb flashing",
        ],
        warrantyTitle: "Premium Cool Roof Warranty",
        warrantyItems: [
          "25-year workmanship warranty",
          "25-year manufacturer warranty",
          "Transferable",
        ],
      },
    ],
  },
];

interface PricingTiersProps {
  showHeader?: boolean;
}

const PricingTiers = ({ showHeader = true }: PricingTiersProps) => {
  const [activeType, setActiveType] = useState<RoofTypeId>("shingles");
  const active = ROOF_TYPES.find((r) => r.id === activeType)!;

  return (
    <div className="w-full">
      {showHeader && (
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="font-heading text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Transparent pricing.<br />
            <span className="text-primary">No middleman.</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            Customers overpay for a new roof by an average of 30% due to middlemen and sales tactics.
            We're here to change that! Premier Roofing Solutions delivers satellite-precise quotes in
            minutes. No sales pitch and zero pressure. Just the real price, upfront.
          </p>
        </div>
      )}

      {/* Roof Type Selector */}
      <div className="text-center mb-10">
        <p className="font-heading font-semibold text-foreground mb-4 text-sm md:text-base">
          Select Roof Type:
        </p>
        <div className="inline-flex bg-muted rounded-full p-1.5 border border-border">
          {ROOF_TYPES.map((rt) => (
            <button
              key={rt.id}
              onClick={() => setActiveType(rt.id)}
              className={`px-6 md:px-10 py-2.5 rounded-full font-heading font-semibold text-sm md:text-base transition-all ${
                activeType === rt.id
                  ? "bg-secondary text-secondary-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {rt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3-Tier Cards */}
      <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
        {active.tiers.map((tier, idx) => {
          const isHighlight = tier.level === "Signature";
          return (
            <motion.div
              key={`${active.id}-${tier.level}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className={`bg-card rounded-2xl border-2 overflow-hidden flex flex-col ${
                isHighlight
                  ? "border-primary shadow-2xl md:scale-[1.03]"
                  : "border-border shadow-md hover:border-primary/40 hover:shadow-lg transition-all"
              }`}
            >
              {/* Header chip */}
              <div className="px-6 pt-6">
                <div
                  className={`inline-block px-5 py-1.5 rounded-md font-heading font-bold text-sm tracking-wide ${
                    isHighlight
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  {tier.level}
                </div>
              </div>

              {/* Price */}
              <div className="px-6 pt-4 pb-2">
                <div className="flex items-baseline gap-2">
                  <span className="font-heading text-5xl font-bold text-foreground">{tier.price}</span>
                  <span className="text-xs text-muted-foreground font-medium">({tier.priceNote})</span>
                </div>
              </div>

              {/* Headline + paragraph */}
              <div className="px-6 pb-5 border-b border-border">
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">{tier.headline}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{tier.paragraph}</p>
              </div>

              {/* Package Includes */}
              <div className="px-6 pt-5 pb-5 border-b border-border">
                <h4 className="font-heading font-bold text-sm text-foreground mb-3 uppercase tracking-wide">
                  {tier.packageTitle}
                </h4>
                <ul className="space-y-2">
                  {tier.packageItems.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Warranty */}
              <div className="px-6 pt-5 pb-6 flex-1">
                <h4 className="font-heading font-bold text-sm text-foreground mb-3 uppercase tracking-wide">
                  {tier.warrantyTitle}
                </h4>
                <ul className="space-y-2">
                  {tier.warrantyItems.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="px-6 pb-6 mt-auto">
                <Link to="/contact" className="block">
                  <Button
                    className={`w-full font-heading font-bold text-base py-6 rounded-md ${
                      isHighlight
                        ? "bg-primary text-primary-foreground hover:bg-accent shadow-lg"
                        : "bg-primary text-primary-foreground hover:bg-accent"
                    }`}
                  >
                    Get Started
                  </Button>
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default PricingTiers;
