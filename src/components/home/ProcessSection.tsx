import { motion } from "framer-motion";
import { Phone, ClipboardCheck, Hammer, Sparkles } from "lucide-react";

const steps = [
  {
    icon: Phone,
    number: "01",
    title: "Free Consultation",
    desc: "Call us or book online. We'll schedule a same-day or next-day visit at no cost — no pressure, no obligation.",
  },
  {
    icon: ClipboardCheck,
    number: "02",
    title: "Detailed Inspection",
    desc: "Our certified inspectors evaluate your roof inside and out. You get a transparent report with photos and a written estimate.",
  },
  {
    icon: Hammer,
    number: "03",
    title: "Expert Installation",
    desc: "Our in-house crew handles every project. We protect your landscaping, clean as we go, and finish on schedule.",
  },
  {
    icon: Sparkles,
    number: "04",
    title: "Warranty & Follow-Up",
    desc: "Manufacturer warranties up to 25 years plus our lifetime workmanship guarantee. We're here long after the job is done.",
  },
];

const ProcessSection = () => (
  <section className="py-24 bg-background">
    <div className="container">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-1 bg-primary" />
          <span className="text-primary font-heading font-semibold text-sm tracking-widest uppercase">Our Process</span>
          <div className="w-12 h-1 bg-primary" />
        </div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-4xl md:text-6xl font-bold mb-4"
        >
          HOW WE <span className="text-primary">WORK</span>
        </motion.h2>
        <p className="text-muted-foreground text-lg">
          From first call to final cleanup — a clear, honest process that respects your time and your home.
        </p>
      </div>

      <div className="relative grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Connecting line on lg+ */}
        <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-primary/30 via-primary to-primary/30 -z-0" />

        {steps.map((s, i) => (
          <motion.div
            key={s.number}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative bg-muted rounded-2xl p-6 hover:bg-secondary hover:text-secondary-foreground hover:-translate-y-2 transition-all group"
          >
            <div className="relative w-20 h-20 mx-auto mb-5">
              <div className="w-20 h-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <s.icon className="w-9 h-9" />
              </div>
              <span className="absolute -top-2 -right-2 w-9 h-9 rounded-full bg-secondary text-secondary-foreground group-hover:bg-primary group-hover:text-primary-foreground font-heading text-sm font-bold flex items-center justify-center border-2 border-background transition-colors">
                {s.number}
              </span>
            </div>
            <h3 className="font-heading text-xl font-bold text-center mb-2">{s.title}</h3>
            <p className="text-sm text-center leading-relaxed group-hover:text-secondary-foreground/80 text-muted-foreground transition-colors">
              {s.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProcessSection;
