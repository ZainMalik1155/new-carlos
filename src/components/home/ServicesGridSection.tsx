import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const gridItems = [
  { title: "Commercial Roof Repair", path: "/services/commercial-roofing" },
  { title: "Flat Roof Repair", path: "/services/flat-roofing" },
  { title: "Residential Roof Repair", path: "/services/residential-roofing" },
  { title: "Roof Cleaning", path: "/services/roof-repair" },
  { title: "Roof Coating", path: "/services/roof-repair" },
  { title: "Roof Inspection", path: "/services/roof-repair" },
  { title: "Roof Leak Repair", path: "/services/roof-repair" },
  { title: "Roof Maintenance", path: "/services/roof-repair" },
  { title: "Roof Patching", path: "/services/roof-repair" },
  { title: "Roof Replacement", path: "/services/residential-roofing" },
  { title: "Roof Restoration", path: "/services/roof-repair" },
  { title: "Shingle Roof Repair", path: "/services/residential-roofing" },
];

const ServicesGridSection = () => (
  <section className="py-24">
    <div className="container">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-1 bg-primary" />
        <span className="text-primary font-heading font-semibold text-sm tracking-widest uppercase">Complete List</span>
      </div>
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-heading text-4xl md:text-6xl font-bold mb-14">
        ALL <span className="text-primary">SERVICES</span>
      </motion.h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {gridItems.map((item, i) => (
          <motion.div key={item.title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}>
            <Link to={item.path} className="group flex items-center justify-between bg-muted hover:bg-primary hover:text-primary-foreground p-5 rounded-xl transition-all duration-300 border border-transparent hover:border-primary hover:shadow-lg hover:-translate-y-1">
              <span className="font-heading text-sm font-semibold">{item.title}</span>
              <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesGridSection;
