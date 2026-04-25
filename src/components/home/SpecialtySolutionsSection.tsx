import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Sun, Flame, FileText, ArrowRight } from "lucide-react";

const solutions = [
  {
    icon: Sun,
    title: "Solar-Ready Roofing",
    desc: "Reinforce or replace your roof before going solar — protect your investment and maximize your panel system's lifespan.",
    bullets: ["Roof reinforcement for solar load", "Underlayment upgrade", "Coordinated solar installer handoff"],
    cta: "Prep My Roof for Solar",
    accent: "from-amber-500/20 to-orange-500/10",
  },
  {
    icon: Flame,
    title: "Fire-Rated Roofing",
    desc: "Class A fire-rated systems built for California's high-risk wildfire zones. Protect your home and improve insurability.",
    bullets: ["Class A fire-rated materials", "Compliant in WUI zones", "Better insurance outcomes"],
    cta: "Get Fire-Rated Quote",
    accent: "from-red-500/20 to-orange-500/10",
  },
  {
    icon: FileText,
    title: "Insurance Claims Help",
    desc: "Storm, fire, or water damage? Our team works directly with your insurer to maximize your coverage — no stress, no guesswork.",
    bullets: ["Free damage assessment", "Insurance documentation", "Direct adjuster coordination"],
    cta: "Start a Claim",
    accent: "from-blue-500/20 to-indigo-500/10",
  },
];

const SpecialtySolutionsSection = () => (
  <section className="py-24 bg-muted">
    <div className="container">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-1 bg-primary" />
          <span className="text-primary font-heading font-semibold text-sm tracking-widest uppercase">Specialty Solutions</span>
          <div className="w-12 h-1 bg-primary" />
        </div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-4xl md:text-6xl font-bold mb-4"
        >
          BUILT FOR <span className="text-primary">CALIFORNIA</span>
        </motion.h2>
        <p className="text-muted-foreground text-lg">
          Beyond standard roofing — specialized services that solve California's unique challenges.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {solutions.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-background rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all border-t-4 border-primary group"
          >
            <div className={`h-32 bg-gradient-to-br ${s.accent} flex items-center justify-center`}>
              <s.icon className="w-16 h-16 text-primary group-hover:scale-110 transition-transform" />
            </div>
            <div className="p-6">
              <h3 className="font-heading text-2xl font-bold mb-3">{s.title}</h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">{s.desc}</p>
              <ul className="space-y-2 mb-6">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm">
                    <span className="text-primary font-bold mt-0.5">✓</span>
                    <span className="text-foreground/80">{b}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1 text-primary font-heading font-bold text-sm hover:gap-2 transition-all"
              >
                {s.cta} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SpecialtySolutionsSection;
