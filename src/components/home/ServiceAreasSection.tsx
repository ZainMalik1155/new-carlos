import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const serviceAreas = [
  "Los Angeles County", "San Fernando Valley", "Pacoima", "Sun Valley",
  "North Hollywood", "Van Nuys", "Burbank", "Glendale",
  "Ventura County", "Santa Clarita", "Sylmar", "Arleta",
  "Northridge", "Reseda", "Canoga Park", "Tarzana",
];

const ServiceAreasSection = () => (
  <section className="py-24 bg-muted">
    <div className="container">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-1 bg-primary" />
        <span className="text-primary font-heading font-semibold text-sm tracking-widest uppercase">Coverage</span>
      </div>
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-heading text-4xl md:text-6xl font-bold mb-14">
        SERVICE <span className="text-primary">AREAS</span>
      </motion.h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
        {serviceAreas.map((area, i) => (
          <motion.div key={area} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} className="flex items-center gap-3 bg-background p-5 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-primary/30 border border-transparent transition-all duration-300">
            <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
            <span className="text-sm font-semibold">{area}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServiceAreasSection;
