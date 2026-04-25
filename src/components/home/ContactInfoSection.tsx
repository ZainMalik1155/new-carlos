import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const contactItems = [
  { icon: Phone, title: "Call Us", lines: ["(747) 249-7802"], href: "tel:7472497802" },
  { icon: Mail, title: "Email Us", lines: ["info@premierroofing.com"], href: "mailto:info@premierroofing.com" },
  { icon: MapPin, title: "Visit Us", lines: ["Pacoima, CA 91331-3806"] },
  { icon: Clock, title: "Hours", lines: ["Mon-Fri: 7AM - 6PM", "Sat: 8AM - 4PM"] },
];

const ContactInfoSection = () => (
  <section className="py-24">
    <div className="container">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-1 bg-primary" />
        <span className="text-primary font-heading font-semibold text-sm tracking-widest uppercase">Contact</span>
      </div>
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-heading text-4xl md:text-6xl font-bold mb-14">
        GET IN <span className="text-primary">TOUCH</span>
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {contactItems.map((item, i) => (
          <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-muted p-8 rounded-xl text-center shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-primary/20">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <item.icon className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-heading font-bold text-lg mb-3">{item.title}</h3>
            {item.lines.map((line) => (
              item.href ? (
                <a key={line} href={item.href} className="block text-muted-foreground text-sm hover:text-primary transition-colors font-medium">{line}</a>
              ) : (
                <p key={line} className="text-muted-foreground text-sm">{line}</p>
              )
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ContactInfoSection;
