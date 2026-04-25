import { motion } from "framer-motion";
import { ShieldCheck, HardHat, AlertTriangle, BadgeCheck } from "lucide-react";
import roofCommercial from "@/assets/roof-commercial.jpg";

const safetyPoints = [
  { icon: ShieldCheck, title: "OSHA Compliant", desc: "All work meets or exceeds OSHA safety standards for roofing operations." },
  { icon: HardHat, title: "Trained Crews", desc: "Our team undergoes regular safety training and certification programs." },
  { icon: AlertTriangle, title: "Hazard Prevention", desc: "Rigorous site inspections before, during, and after every project." },
  { icon: BadgeCheck, title: "Fully Insured", desc: "Complete liability and workers' compensation coverage for your peace of mind." },
];

const SafetySection = () => (
  <section className="py-24 relative overflow-hidden">
    <div className="absolute inset-0">
      <img src={roofCommercial} alt="" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/95 via-secondary/90 to-primary/30" />
    </div>

    <div className="container relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-1 bg-primary" />
            <span className="text-primary font-heading font-semibold text-sm tracking-widest uppercase">Safety First</span>
          </div>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-secondary-foreground mb-6">
            Highest <span className="text-primary">Safety Standards</span>
          </h2>
          <p className="text-secondary-foreground/80 mb-8 leading-relaxed text-lg">
            As a family-owned business, we bring discipline, integrity, and attention to detail to every project. Our hand-selected and highly trained technicians follow strict safety protocols on every job site.
          </p>
          <p className="text-secondary-foreground/70 leading-relaxed">
            We do not cut corners. From specialized fall-prevention equipment to ongoing safety training, our crews are committed to doing the job right the first time, every time.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {safetyPoints.map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-primary-foreground/10 backdrop-blur-sm border border-primary/20 p-6 rounded-xl text-center hover:border-primary/50 hover:bg-primary/10 transition-all">
              <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-heading text-lg font-bold mb-2 text-secondary-foreground">{item.title}</h3>
              <p className="text-secondary-foreground/70 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default SafetySection;
