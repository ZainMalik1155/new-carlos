import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import realRoof4 from "@/assets/real-roof-4.jpg";

const ParallaxSection = () => (
  <section className="relative h-[500px] md:h-[600px] overflow-hidden flex items-center justify-center">
    {/* Fixed background image */}
    <div
      className="absolute inset-0 bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${realRoof4})` }}
    />
    <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 via-secondary/70 to-secondary/80" />

    <div className="container relative z-10 text-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6">
          PROTECTING YOUR HOME<br />
          <span className="text-primary">IS OUR PRIORITY</span>
        </h2>
        <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          With over 10 years of experience and 500+ completed projects, we deliver roofing solutions that stand the test of time.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/contact">
            <Button className="bg-primary text-primary-foreground font-heading text-lg px-8 py-6 hover:bg-accent shadow-lg shadow-primary/30">
              GET YOUR FREE ESTIMATE <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <a href="tel:7472497802">
            <Button variant="outline" className="border-primary/60 text-primary-foreground font-heading text-lg px-8 py-6 hover:bg-primary/20 hover:border-primary backdrop-blur">
              <Phone className="mr-2 w-5 h-5" /> (747) 249-7802
            </Button>
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default ParallaxSection;
