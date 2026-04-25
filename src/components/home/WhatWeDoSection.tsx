import { motion } from "framer-motion";
import { Wrench, Search, Paintbrush, RotateCcw, Droplets, Layers, Hammer, ClipboardCheck } from "lucide-react";
import realRoof5 from "@/assets/real-roof-5.jpg";
import realRoof4 from "@/assets/real-roof-4.jpg";

const items = [
  { icon: Wrench, title: "Roof Repair", desc: "Quick fixes for leaks, storm damage, and wear." },
  { icon: Search, title: "Roof Inspection", desc: "Thorough assessment of your roof's condition." },
  { icon: Paintbrush, title: "Roof Coating", desc: "Protective coatings to extend roof lifespan." },
  { icon: RotateCcw, title: "Roof Replacement", desc: "Complete tear-off and new installation." },
  { icon: Droplets, title: "Leak Repair", desc: "Pinpoint and fix leaks before they spread." },
  { icon: Layers, title: "Roof Restoration", desc: "Restore aging roofs to like-new condition." },
  { icon: Hammer, title: "Tile Repair", desc: "Replace broken or missing roof tiles." },
  { icon: ClipboardCheck, title: "Maintenance Plans", desc: "Scheduled maintenance to prevent costly repairs." },
];

const servicesList = [
  "Roof inspections",
  "Roof maintenance",
  "Roof repair",
  "Free estimates",
  "Roof replacement for solar panels / solar-ready roofs",
  "Fire-rated and fire-retardant roofing systems",
];

const WhatWeDoSection = () => (
  <section className="py-24 bg-secondary text-secondary-foreground relative overflow-hidden">
    <div className="container relative z-10">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-1 bg-primary" />
        <span className="text-primary font-heading font-semibold text-sm tracking-widest uppercase">Our Expertise</span>
      </div>
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-heading text-4xl md:text-6xl font-bold mb-6">
        WHAT <span className="text-primary">WE DO?</span>
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <p className="text-secondary-foreground/80 leading-relaxed mb-6">
            Your roof is one of the most important investments you'll ever make in your home. At Premier Roofing Solutions, we know that protecting your family and property starts with a strong, reliable roof. As a family-owned company with years of experience, quality, safety and precision are our top priorities.
          </p>
          <p className="text-secondary-foreground/80 leading-relaxed mb-6">
            Whether you need a small repair or a full roof replacement, our in-house team delivers expert craftsmanship every time. We also specialize in fire-rated and fire-retardant roofing solutions, an essential upgrade for California homes in high fire-risk areas.
          </p>
          <h3 className="font-heading text-xl font-bold text-primary mb-4">Our Residential Roofing Services Include:</h3>
          <ul className="space-y-2 mb-8">
            {servicesList.map((s) => (
              <li key={s} className="flex items-start gap-2">
                <span className="text-primary mt-1 text-lg">•</span>
                <span className="text-secondary-foreground/80 text-sm">{s}</span>
              </li>
            ))}
          </ul>
          <p className="text-secondary-foreground/70 leading-relaxed italic border-l-4 border-primary pl-4">
            Through dedication, teamwork, and an unwavering commitment to safety and customer satisfaction, we make sure every roof is done right the first time, guaranteed.
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative space-y-6">
          <div className="relative rounded-xl overflow-hidden shadow-xl">
            <img src={realRoof5} alt="Roofing Work" className="w-full h-80 object-cover" loading="lazy" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/80 to-transparent p-6">
              <span className="font-heading text-2xl font-bold text-primary-foreground">PREMIER</span>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-xl">
            <img src={realRoof4} alt="Roofing Detail" className="w-full h-72 object-cover" loading="lazy" />
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((item, i) => (
          <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="bg-secondary-foreground/5 border border-secondary-foreground/10 p-6 rounded-xl text-center hover:border-primary/50 hover:bg-primary/10 transition-all group">
            <div className="w-12 h-12 rounded-lg bg-primary/15 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/25 transition-colors">
              <item.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-heading text-sm font-bold mb-1">{item.title}</h3>
            <p className="text-secondary-foreground/60 text-xs">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhatWeDoSection;
