import { motion } from "framer-motion";
import { Shield, Star, DollarSign, Users, Award, Clock } from "lucide-react";
import gorillaCharacter from "@/assets/gorilla-character.png";

const whyUs = [
  { icon: Shield, title: "Expert Team", desc: "Licensed professionals with years of experience in all roofing systems." },
  { icon: Star, title: "Quality Materials", desc: "We use only top-grade roofing materials from certified manufacturers." },
  { icon: DollarSign, title: "Transparent Pricing", desc: "No hidden fees. Honest, detailed quotes every single time." },
  { icon: Users, title: "Customer Satisfaction", desc: "500+ happy customers and 5-star reviews across LA County." },
  { icon: Award, title: "Certified Contractors", desc: "GAF certified and preferred contractors with industry credentials." },
  { icon: Clock, title: "On-Time Delivery", desc: "We respect your schedule and deliver projects on time, every time." },
];

const WhyChooseUsSection = () => (
  <section className="py-24 bg-gradient-to-br from-secondary via-secondary to-primary/10 text-secondary-foreground">
    <div className="container">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-1 bg-primary" />
            <span className="text-primary font-heading font-semibold text-sm tracking-widest uppercase">Why Us</span>
          </div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-heading text-4xl md:text-6xl font-bold mb-10">
            WHY CHOOSE <span className="text-primary">PREMIER?</span>
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whyUs.map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex gap-4 bg-secondary-foreground/5 border border-secondary-foreground/10 p-4 rounded-xl hover:border-primary/50 hover:bg-primary/5 transition-all">
                <div className="w-12 h-12 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-bold">{item.title}</h3>
                  <p className="text-secondary-foreground/60 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="flex justify-center">
          <img src={gorillaCharacter} alt="Premier Roofing Gorilla Mascot" className="max-h-[500px] drop-shadow-2xl" />
        </motion.div>
      </div>
    </div>
  </section>
);

export default WhyChooseUsSection;
