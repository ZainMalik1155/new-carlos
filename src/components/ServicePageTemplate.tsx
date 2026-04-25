import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import BookingForm from "./BookingForm";
import gorillaMascot from "@/assets/gorilla-mascot.jpeg";

interface ServicePageProps {
  title: string;
  subtitle: string;
  heroImage: string;
  intro: string;
  benefits: { title: string; description: string }[];
  services: string[];
  process?: { step: string; description: string }[];
}

const ServicePageTemplate = ({
  title,
  subtitle,
  heroImage,
  intro,
  benefits,
  services,
  process,
}: ServicePageProps) => (
  <>
    {/* Hero */}
    <section className="relative h-[50vh] min-h-[400px] flex items-center">
      <div className="absolute inset-0">
        <img src={heroImage} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-secondary/80" />
      </div>
      <div className="container relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-5xl md:text-6xl font-bold text-primary-foreground"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-primary-foreground/80 mt-4 max-w-xl"
        >
          {subtitle}
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          <Link to="/contact">
            <Button className="mt-6 bg-primary text-primary-foreground font-heading text-lg px-8 py-6 hover:bg-accent">
              GET FREE QUOTE <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>

    {/* Intro + Gorilla */}
    <section className="py-20">
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <h2 className="font-heading text-4xl font-bold mb-6">
            ABOUT OUR <span className="text-primary">{title.toUpperCase()}</span> SERVICES
          </h2>
          <p className="text-muted-foreground leading-relaxed text-lg">{intro}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <img src={gorillaMascot} alt="Premier Roofing Mascot" className="max-h-[400px] rounded-2xl shadow-2xl" />
        </motion.div>
      </div>
    </section>

    {/* Benefits */}
    <section className="py-20 bg-muted">
      <div className="container">
        <h2 className="font-heading text-4xl font-bold text-center mb-12">
          WHY CHOOSE OUR <span className="text-primary">{title.toUpperCase()}</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-background p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow border-t-4 border-primary"
            >
              <h3 className="font-heading text-xl font-bold mb-3">{b.title}</h3>
              <p className="text-muted-foreground">{b.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Process */}
    {process && (
      <section className="py-20">
        <div className="container">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">
            OUR <span className="text-primary">PROCESS</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground font-heading text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                  {i + 1}
                </div>
                <h3 className="font-heading text-lg font-bold mb-2">{p.step}</h3>
                <p className="text-muted-foreground text-sm">{p.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    )}

    {/* Services List */}
    <section className="py-20 bg-secondary text-secondary-foreground">
      <div className="container max-w-3xl">
        <h2 className="font-heading text-4xl font-bold text-center mb-12">
          SERVICES <span className="text-primary">INCLUDED</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3"
            >
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
              <span>{s}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <BookingForm />
  </>
);

export default ServicePageTemplate;
