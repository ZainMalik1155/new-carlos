import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Phone, Shield, Award, Clock, CheckCircle2 } from "lucide-react";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import BookingForm from "@/components/BookingForm";
import PricingTiers from "@/components/PricingTiers";
import { Button } from "@/components/ui/button";

const includedFeatures = [
  "Free on-site inspection & written estimate",
  "Tear-off & disposal of existing roofing",
  "Premium underlayment & flashing",
  "Manufacturer-certified installation",
  "Full job-site clean-up & magnetic nail sweep",
  "Workmanship warranty included",
];

const factors = [
  { icon: Award, title: "Roof Size & Pitch", desc: "Larger or steeper roofs require more material, labor, and safety equipment." },
  { icon: Shield, title: "Material & Brand", desc: "GAF, Owens Corning, Eagle, and other premium brands carry different price points." },
  { icon: Clock, title: "Tear-Off Layers", desc: "Removing multiple existing roof layers adds labor and disposal cost." },
];

const Pricing = () => (
  <Layout>
    <SEO
      title="California Roofing Prices | Premier Roofing Solutions"
      description="Transparent California roofing prices for shingle, tile, and flat roofs. Honest per-square-foot pricing with no hidden fees. Get your free quote today."
      canonical="/pricing"
    />

    {/* Hero */}
    <section className="relative bg-secondary text-secondary-foreground py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary to-primary/20" />
      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="inline-block bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            California Pricing
          </span>
          <h1 className="font-heading text-5xl md:text-7xl font-bold mb-6 leading-[0.95]">
            TRANSPARENT <span className="text-primary">PRICING.</span><br />
            NO <span className="text-primary">MIDDLEMAN.</span>
          </h1>
          <p className="text-lg md:text-xl text-secondary-foreground/80 max-w-2xl leading-relaxed">
            Customers overpay for a new roof by an average of 30% due to middlemen and sales tactics.
            We're here to change that! Premier Roofing Solutions delivers satellite-precise quotes in
            minutes. No sales pitch and zero pressure. Just the real price, upfront.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link to="/contact">
              <Button className="bg-primary text-primary-foreground font-heading text-lg px-8 py-6 hover:bg-accent shadow-xl rounded-md">
                GET FREE QUOTE <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <a href="tel:7472497802">
              <Button variant="outline" className="font-heading text-lg px-8 py-6 border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-secondary rounded-md">
                <Phone className="mr-2 w-5 h-5" /> (747) 249-7802
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Long-form Intro */}
    <section className="py-16 bg-background">
      <div className="container max-w-4xl">
        <p className="text-foreground text-lg leading-relaxed mb-6">
          At <strong>Premier Roofing Solutions</strong>, we are committed to providing accurate,
          competitive pricing based on your specific roofing needs. To ensure that you receive the
          most precise and tailored quote, we encourage you to reach out for a free detailed phone
          quote.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Our fixed rates are intended to cover the standard scope of work for most projects and a
          site inspection is required to assess any unique conditions of your roof and property,
          which may uncover the need for additional work, such as removal of extra roofing layers,
          damaged decking replacement, or compliance with city requirements. Some properties, such
          as those with steep-pitched roofs, limited access, or specific structural materials, may
          require extra labor, equipment, or specialized installation techniques.
        </p>
      </div>
    </section>

    {/* Pricing Tiers */}
    <section className="py-16 bg-muted/30">
      <div className="container">
        <PricingTiers />
      </div>
    </section>

    {/* Permits & Disclaimer */}
    <section className="py-16 bg-background">
      <div className="container max-w-4xl">
        <div className="bg-muted/40 border-l-4 border-primary p-6 md:p-8 rounded-r-xl mb-8">
          <h3 className="font-heading text-xl font-bold mb-3">Permits & Additional Work</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            For projects that require permits, a <strong>$250 processing fee</strong> will be added,
            along with the actual cost of the city permit. The processing fee covers essential tasks,
            including completing and submitting paperwork at the city office, coordinating with city
            staff, and attending required inspections.
          </p>
          <p className="text-muted-foreground leading-relaxed text-sm">
            Any additional work, material adjustments, or city requirements may affect the final cost,
            and all terms and pricing are subject to availability and may be modified due to unforeseen
            conditions or fluctuations in material costs. We reserve the right to adjust pricing and
            scope of work as needed to comply with industry standards, regulations, and any factors
            beyond our control, including but not limited to changes in material prices or local laws.
          </p>
        </div>
      </div>
    </section>

    {/* What's included */}
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-primary font-heading font-semibold text-sm tracking-widest uppercase mb-3 block">
              What's Included
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              EVERY QUOTE COVERS <span className="text-primary">THE ESSENTIALS</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              We don't nickel-and-dime our customers. Our prices include the materials, labor,
              and clean-up needed to deliver a complete, code-compliant roofing system.
            </p>
            <ul className="space-y-3">
              {includedFeatures.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4">
            {factors.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/40 hover:shadow-lg transition-all"
              >
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <f.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold mb-2">{f.title}</h3>
                    <p className="text-muted-foreground text-sm">{f.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Financing CTA */}
    <section className="py-20 bg-secondary text-secondary-foreground">
      <div className="container text-center max-w-3xl">
        <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
          NEED <span className="text-primary">FLEXIBLE FINANCING?</span>
        </h2>
        <p className="text-secondary-foreground/80 text-lg mb-8">
          Don't let a tight budget hold up your roof. We offer affordable monthly payment plans
          with approved credit — get the roof you need today, pay over time.
        </p>
        <Link to="/financing">
          <Button className="bg-primary text-primary-foreground font-heading text-lg px-8 py-6 hover:bg-accent shadow-xl rounded-md">
            EXPLORE FINANCING OPTIONS <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Link>
      </div>
    </section>

    <BookingForm />
  </Layout>
);

export default Pricing;
