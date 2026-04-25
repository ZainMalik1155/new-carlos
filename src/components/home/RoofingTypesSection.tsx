import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import roofResidential from "@/assets/roof-residential.jpg";
import roofCommercial from "@/assets/roof-commercial.jpg";
import roofFlat from "@/assets/roof-flat.jpg";

const types = [
  { title: "Asphalt Shingles", desc: "Most popular and cost-effective option for residential roofing. Available in a wide range of colors, styles, and energy-efficient options.", image: roofResidential },
  { title: "Flat / TPO Roofing", desc: "Energy-efficient single-ply membrane systems ideal for commercial and flat roof applications. Superior durability and weather resistance.", image: roofFlat },
  { title: "Tile Roofing", desc: "Durable clay and concrete tile options that add elegance and withstand extreme weather conditions. Perfect for Southern California homes.", image: roofCommercial },
];

const RoofingTypesSection = () => (
  <section className="py-24 bg-muted">
    <div className="container">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-1 bg-primary" />
        <span className="text-primary font-heading font-semibold text-sm tracking-widest uppercase">Roofing Materials</span>
      </div>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
        <p className="text-muted-foreground uppercase tracking-widest text-sm mb-2">NO MATTER WHAT ROOFING STYLE YOU NEED,</p>
        <h2 className="font-heading text-4xl md:text-6xl font-bold">
          WE HAVE YOU <span className="text-primary">COVERED.</span>
        </h2>
      </motion.div>

      <p className="text-muted-foreground mb-12 max-w-3xl leading-relaxed">
        At Premier Roofing Solutions, we specialize in premium, certified roofing systems built to last. As certified contractors, we offer homeowners the best the industry has to offer — from modern energy-efficient shingles to luxury tiles designed for timeless curb appeal.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {types.map((t, i) => (
          <motion.div key={t.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="group bg-background rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 duration-300">
            <div className="relative overflow-hidden">
              <img src={t.image} alt={t.title} className="w-full h-60 object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-heading font-bold px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">PREMIER</div>
            </div>
            <div className="p-6">
              <h3 className="font-heading text-xl font-bold mb-3">{t.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{t.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link to="/contact">
          <Button className="bg-primary text-primary-foreground font-heading text-lg px-8 py-6 hover:bg-accent shadow-lg">
            Schedule a Consultation <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Link>
      </div>
    </div>
  </section>
);

export default RoofingTypesSection;
