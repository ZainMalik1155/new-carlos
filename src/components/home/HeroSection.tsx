import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Phone, Star, Shield, Award, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroPoster from "@/assets/hero-aerial-luxury.jpg";

const HeroSection = () => (
  <section className="relative h-[95vh] min-h-[700px] flex items-center overflow-hidden bg-secondary">
    <video
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={heroPoster}
      disablePictureInPicture
      disableRemotePlayback
      className="absolute inset-0 w-full h-full object-cover"
      style={{
        filter: "contrast(1.08) saturate(1.15) brightness(1.02)",
        imageRendering: "crisp-edges",
        transform: "translate3d(0,0,0) scale(1.001)",
        backfaceVisibility: "hidden",
        willChange: "transform",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      <source src="/hero-video.mp4" type="video/mp4" />
    </video>
    {/* Subtle dark overlay for text legibility — kept light so video stays crisp */}
    <div className="absolute inset-0 bg-gradient-to-r from-secondary/70 via-secondary/30 to-secondary/10" />
    <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 via-transparent to-secondary/40" />
    
    <div className="container relative z-10">
      <div className="max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          {/* Trust badge */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="inline-flex items-center gap-2 bg-primary/20 border border-primary/40 rounded-full px-5 py-2.5 mb-8">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-primary text-primary" />)}
            </div>
            <span className="text-primary-foreground/90 text-sm font-semibold">Rated 5.0 on Google</span>
          </motion.div>

          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground leading-[0.95]">
            YOUR ROOF.<br />
            <span className="text-gradient bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">OUR MISSION.</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 mt-6 max-w-lg leading-relaxed">
            Premier Roofing Solutions delivers top-quality roofing services across Los Angeles. From repairs to full replacements — we've got you covered.
          </p>

          {/* Stats */}
          <div className="flex gap-10 mt-10 mb-10">
            {[
              { num: "500+", label: "Projects", icon: Award },
              { num: "100%", label: "Satisfaction", icon: Shield },
              { num: "10+", label: "Years Exp.", icon: Clock },
            ].map((s) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                <span className="font-heading text-4xl md:text-5xl font-bold text-primary">{s.num}</span>
                <span className="block text-primary-foreground/60 text-sm mt-1">{s.label}</span>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <Link to="/contact">
              <Button className="bg-secondary text-secondary-foreground font-heading text-lg px-8 py-6 hover:bg-secondary/80 shadow-xl rounded-md">
                GET FREE QUOTE <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <a href="tel:7472497802">
              <Button className="bg-primary text-primary-foreground font-heading text-lg px-8 py-6 hover:bg-accent shadow-xl rounded-md">
                <Phone className="mr-2 w-5 h-5" /> (747) 249-7802
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </div>

    {/* Bottom gradient fade */}
    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
  </section>
);

export default HeroSection;
