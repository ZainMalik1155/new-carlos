import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CreditCard, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const FinancingBanner = () => (
  <section className="py-16 relative overflow-hidden bg-gradient-to-br from-primary via-accent to-primary">
    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
    <div className="container relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col lg:flex-row items-center gap-8 text-primary-foreground text-center lg:text-left"
      >
        <div className="bg-primary-foreground/10 backdrop-blur p-6 rounded-2xl border border-primary-foreground/20">
          <CreditCard className="w-16 h-16" />
        </div>
        <div className="flex-1">
          <span className="inline-block bg-primary-foreground/20 text-primary-foreground text-xs font-bold px-3 py-1 rounded-full mb-3">
            NEW! 0% APR FINANCING AVAILABLE
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-2">
            GET YOUR ROOF NOW. PAY OVER TIME.
          </h2>
          <p className="text-lg opacity-90">
            Flexible financing from $99/month. Quick approval — get started today.
          </p>
        </div>
        <Link to="/financing">
          <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/80 font-heading text-lg px-8 py-6 shadow-xl">
            EXPLORE PLANS <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Link>
      </motion.div>
    </div>
  </section>
);

export default FinancingBanner;
