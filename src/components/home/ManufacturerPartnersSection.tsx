import { motion } from "framer-motion";
import { Award, ShieldCheck } from "lucide-react";

const partners = [
  { name: "GAF", tag: "Master Elite® Certified" },
  { name: "Owens Corning", tag: "Platinum Preferred" },
  { name: "CertainTeed", tag: "SELECT ShingleMaster™" },
  { name: "Polyglass", tag: "Preferred Contractor" },
  { name: "DaVinci", tag: "Roofscapes Authorized" },
  { name: "Malarkey", tag: "Emerald Pro™" },
  { name: "Westlake Royal", tag: "Authorized Installer" },
  { name: "Eagle Roofing", tag: "Tile Specialist" },
];

const ManufacturerPartnersSection = () => (
  <section className="py-24 bg-background">
    <div className="container">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
          <Award className="w-4 h-4" />
          <span className="font-heading text-sm font-bold tracking-wider">CERTIFIED INSTALLER</span>
        </div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-4xl md:text-6xl font-bold mb-4"
        >
          BACKED BY THE <span className="text-primary">INDUSTRY'S BEST</span>
        </motion.h2>
        <p className="text-muted-foreground text-lg">
          We're certified with every major manufacturer — that means premium materials, manufacturer-backed warranties up to 25 years, and installation done right the first time.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {partners.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group relative bg-muted hover:bg-secondary border-2 border-transparent hover:border-primary p-6 rounded-2xl text-center transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            <ShieldCheck className="w-8 h-8 text-primary mx-auto mb-3" />
            <h3 className="font-heading text-xl font-bold mb-1 group-hover:text-primary-foreground transition-colors">
              {p.name}
            </h3>
            <p className="text-xs text-muted-foreground group-hover:text-primary-foreground/70 font-semibold uppercase tracking-wide">
              {p.tag}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-12 max-w-3xl mx-auto bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/20 rounded-2xl p-6 text-center"
      >
        <p className="text-foreground/80 text-base">
          <strong className="text-primary">Less than 2%</strong> of roofing contractors in the United States hold the GAF Master Elite® designation. We're proud to be one of them.
        </p>
      </motion.div>
    </div>
  </section>
);

export default ManufacturerPartnersSection;
