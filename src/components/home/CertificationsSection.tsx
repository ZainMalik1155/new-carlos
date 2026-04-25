import { motion } from "framer-motion";
import { Shield, Award } from "lucide-react";

const certifications = [
  "GAF Master Elite",
  "Owens Corning Preferred",
  "CertainTeed Select",
  "Polyglass Preferred",
  "DaVinci Roofscapes",
  "Malarkey Roofing",
  "Westlake Royal",
  "Eagle Roofing",
];

const CertificationsSection = () => (
  <section className="py-16 bg-muted border-y">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10"
      >
        <div className="flex items-center justify-center gap-2 text-primary mb-3">
          <Award className="w-5 h-5" />
          <span className="font-heading font-bold tracking-widest text-sm">CERTIFIED PARTNERS</span>
          <Award className="w-5 h-5" />
        </div>
        <h2 className="font-heading text-3xl md:text-4xl font-bold">
          MANUFACTURER <span className="text-primary">CERTIFIED</span> & TRUSTED
        </h2>
        <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
          We hold elite certifications from the top names in roofing — earned by less than 2% of contractors nationwide.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {certifications.map((cert, i) => (
          <motion.div
            key={cert}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="bg-background rounded-xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all border-2 border-transparent hover:border-primary/30 text-center group"
          >
            <Shield className="w-8 h-8 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <p className="font-heading font-bold text-sm md:text-base">{cert}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CertificationsSection;
