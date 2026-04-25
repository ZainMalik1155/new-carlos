import { motion } from "framer-motion";
import { Users, Star, Calendar, Award } from "lucide-react";

const stats = [
  { icon: Users, num: "4,000+", label: "Roofs Installed", desc: "Across Southern California" },
  { icon: Star, num: "5.0", label: "Google Rating", desc: "From 700+ reviews" },
  { icon: Calendar, num: "10+", label: "Years Experience", desc: "Family-owned business" },
  { icon: Award, num: "25", label: "Year Warranty", desc: "On all installations" },
];

const StatsCounterSection = () => (
  <section className="py-20 bg-secondary text-secondary-foreground relative overflow-hidden">
    <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "linear-gradient(45deg, white 25%, transparent 25%, transparent 75%, white 75%)", backgroundSize: "20px 20px" }} />
    <div className="container relative z-10">
      <div className="text-center mb-12">
        <span className="text-primary font-heading font-bold tracking-widest text-sm">BY THE NUMBERS</span>
        <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3">
          PROVEN <span className="text-primary">RESULTS</span>
        </h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-secondary-foreground/5 backdrop-blur border border-secondary-foreground/10 p-8 rounded-2xl text-center hover:bg-primary/10 hover:border-primary/30 transition-all group"
          >
            <s.icon className="w-10 h-10 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
            <div className="font-heading text-4xl md:text-5xl font-bold text-primary">{s.num}</div>
            <div className="font-heading font-bold mt-2">{s.label}</div>
            <div className="text-sm opacity-70 mt-1">{s.desc}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default StatsCounterSection;
