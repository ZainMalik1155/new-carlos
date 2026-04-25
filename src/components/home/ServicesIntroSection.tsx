import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import roofResidential from "@/assets/roof-residential.jpg";
import roofCommercial from "@/assets/roof-commercial.jpg";
import roofFlat from "@/assets/roof-flat.jpg";
import roofRepair from "@/assets/roof-repair.jpg";

const services = [
  { title: "Roof Repair", desc: "Fast, reliable repairs to protect your home from leaks and damage.", image: roofRepair, path: "/services/roof-repair" },
  { title: "Commercial Roofing", desc: "Durable roofing solutions designed for businesses and commercial properties.", image: roofCommercial, path: "/services/commercial-roofing" },
  { title: "Flat Roofing", desc: "Expert installation and repair of flat roofing systems.", image: roofFlat, path: "/services/flat-roofing" },
  { title: "Residential Roofing", desc: "Complete residential roofing services for your home.", image: roofResidential, path: "/services/residential-roofing" },
];

const ServicesIntroSection = () => (
  <section className="py-24" id="services-intro">
    <div className="container">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-1 bg-primary" />
        <span className="text-primary font-heading font-semibold text-sm tracking-widest uppercase">What We Offer</span>
      </div>
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-heading text-4xl md:text-6xl font-bold mb-4">
        OUR <span className="text-primary">SERVICES</span>
      </motion.h2>
      <p className="text-muted-foreground mb-14 max-w-xl">
        Comprehensive roofing solutions for residential and commercial properties throughout Los Angeles.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => (
          <motion.div key={s.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <Link to={s.path} className="group block">
              <div className="relative overflow-hidden rounded-xl shadow-lg h-[380px]">
                <img src={s.image} alt={s.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/40 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary text-primary-foreground text-xs font-heading font-bold px-3 py-1 rounded-full">PREMIER</span>
                </div>
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="font-heading text-xl font-bold text-primary-foreground">{s.title}</h3>
                  <p className="text-primary-foreground/70 text-sm mt-1">{s.desc}</p>
                  <span className="inline-flex items-center text-primary text-sm mt-3 font-semibold group-hover:gap-2 transition-all">
                    Learn More <ArrowRight className="w-4 h-4 ml-1" />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesIntroSection;
