import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Shield, Award, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import realRoof4 from "@/assets/real-roof-4.jpg";

const highlights = [
  "Licensed & insured roofing professionals",
  "Serving LA County & San Fernando Valley",
  "Over 500+ successful projects completed",
  "100% customer satisfaction guarantee",
  "Free estimates & transparent pricing",
];

const stats = [
  { icon: Shield, num: "10+", label: "Years Experience" },
  { icon: Award, num: "500+", label: "Projects Completed" },
  { icon: Users, num: "100%", label: "Satisfaction Rate" },
];

const AboutSection = () => (
  <section className="py-24 bg-secondary text-secondary-foreground relative overflow-hidden" id="about">
    <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.4\"%3E%3Cpath d=\"M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" }} />
    
    <div className="container relative z-10">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-1 bg-primary" />
        <span className="text-primary font-heading font-semibold text-sm tracking-widest uppercase">About Us</span>
      </div>
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-heading text-4xl md:text-6xl font-bold mb-6">
        ABOUT <span className="text-primary">PREMIER ROOFING</span>
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 mb-16">
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-secondary-foreground/5 border-l-4 border-primary p-8 md:p-12">
          <h3 className="font-heading text-2xl font-bold text-primary mb-6">Premier Roofing Service</h3>
          <p className="text-secondary-foreground/80 mb-6 leading-relaxed">
            At Premier Roofing, we believe your roof is one of the most important investments you can make for your home. When a problem arises, you need a trusted roofing contractor who delivers quality, reliability, and peace of mind.
          </p>
          <p className="text-secondary-foreground/80 mb-6 leading-relaxed">
            What began in Pacoima has now grown into one of the most respected roofing companies in Southern California, built on word-of-mouth referrals and over 500 five-star reviews.
          </p>
          <div className="space-y-3">
            {highlights.map((h) => (
              <div key={h} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-sm font-medium">{h}</span>
              </div>
            ))}
          </div>
          <Link to="/contact" className="inline-block mt-8">
            <Button className="bg-primary text-primary-foreground font-heading hover:bg-accent px-8 py-5">
              Contact our staff today <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
          <img src={realRoof4} alt="Premier Roofing Work" className="w-full h-full object-cover min-h-[400px]" />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/80 to-transparent p-6">
            <span className="font-heading text-2xl font-bold text-primary-foreground">PREMIER</span>
          </div>
        </motion.div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-6">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-secondary-foreground/5 border border-secondary-foreground/10 p-6 rounded-xl text-center hover:border-primary/40 transition-colors">
            <s.icon className="w-8 h-8 text-primary mx-auto mb-3" />
            <span className="font-heading text-3xl font-bold text-primary block">{s.num}</span>
            <span className="text-secondary-foreground/70 text-sm">{s.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
