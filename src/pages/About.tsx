import Layout from "@/components/Layout";
import BookingForm from "@/components/BookingForm";
import { motion } from "framer-motion";
import { Award, Shield, Users, Heart, Star, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import teamPhoto from "@/assets/team-photo.jpg";
import gorillaCharacter from "@/assets/gorilla-character.png";
import roofResidential from "@/assets/roof-residential.jpg";

const values = [
  { icon: Shield, title: "Integrity", desc: "Honest assessments, transparent pricing, and no hidden fees — ever." },
  { icon: Award, title: "Quality", desc: "GAF Master Elite certified craftsmanship using only premium materials." },
  { icon: Users, title: "Community", desc: "Family-owned and proud to serve our Southern California neighbors." },
  { icon: Heart, title: "Care", desc: "We treat every home like it's our own — clean, careful, and complete." },
];

const milestones = [
  { num: "10+", label: "Years in Business" },
  { num: "4,000+", label: "Roofs Installed" },
  { num: "700+", label: "5-Star Reviews" },
  { num: "100%", label: "Satisfaction Rate" },
];

const About = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-[60vh] min-h-[450px] flex items-center">
      <div className="absolute inset-0">
        <img src={roofResidential} alt="Premier Roofing team" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/70 to-secondary/40" />
      </div>
      <div className="container relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <span className="inline-block bg-primary/20 border border-primary/40 text-primary-foreground text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            ABOUT PREMIER ROOFING
          </span>
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-primary-foreground leading-tight">
            BUILT ON TRUST.<br />
            <span className="text-primary">PROVEN BY RESULTS.</span>
          </h1>
          <p className="text-xl text-primary-foreground/80 mt-6 max-w-2xl">
            A family-owned roofing company serving Southern California with integrity, expertise, and unmatched craftsmanship for over a decade.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Story */}
    <section className="py-24">
      <div className="container grid lg:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <span className="text-primary font-heading font-bold tracking-widest text-sm">OUR STORY</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3 mb-6">
            FROM A SMALL CREW TO <span className="text-primary">SOUTHERN CALIFORNIA'S MOST TRUSTED</span>
          </h2>
          <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
            <p>
              Premier Roofing Solutions started with a simple promise: deliver honest, high-quality roofing work to every homeowner who trusts us with their biggest investment.
            </p>
            <p>
              What began as a small local crew in Pacoima has grown into one of the most respected roofing contractors in Southern California — built entirely on word-of-mouth referrals, 5-star reviews, and a refusal to ever cut corners.
            </p>
            <p>
              Today, with over 4,000 roofs installed and a perfect 5.0 Google rating, we're still the same family-owned company we always were — just with a bigger crew and an even deeper commitment to our community.
            </p>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
          <img src={teamPhoto} alt="Our roofing team" className="rounded-2xl shadow-2xl w-full" loading="lazy" />
          <div className="absolute -bottom-8 -left-8 bg-primary text-primary-foreground p-6 rounded-xl shadow-2xl hidden md:block">
            <div className="flex gap-1 mb-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <p className="font-heading text-3xl font-bold">5.0</p>
            <p className="text-sm">700+ Google Reviews</p>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Stats */}
    <section className="py-20 bg-secondary text-secondary-foreground">
      <div className="container grid grid-cols-2 lg:grid-cols-4 gap-8">
        {milestones.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center"
          >
            <div className="font-heading text-5xl md:text-6xl font-bold text-primary">{m.num}</div>
            <div className="text-sm md:text-base mt-2 opacity-80">{m.label}</div>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Values */}
    <section className="py-24 bg-muted">
      <div className="container">
        <div className="text-center mb-16">
          <span className="text-primary font-heading font-bold tracking-widest text-sm">OUR CORE VALUES</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3">
            WHAT WE <span className="text-primary">STAND FOR</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-background p-8 rounded-xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all border-t-4 border-primary text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <v.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3">{v.title}</h3>
              <p className="text-muted-foreground">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Why us */}
    <section className="py-24">
      <div className="container grid lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex justify-center">
          <img src={gorillaCharacter} alt="Premier Roofing mascot" className="max-h-[450px] object-contain" loading="lazy" />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <span className="text-primary font-heading font-bold tracking-widest text-sm">WHY HOMEOWNERS CHOOSE US</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3 mb-6">
            THE PREMIER <span className="text-primary">DIFFERENCE</span>
          </h2>
          <ul className="space-y-4">
            {[
              "Licensed, bonded, and fully insured (CA License #1137510)",
              "GAF Master Elite Certified — top 2% of contractors nationwide",
              "Lifetime material warranty + 25-year workmanship guarantee",
              "Free in-home estimates with no high-pressure sales tactics",
              "Same-week scheduling for most projects",
              "Flexible financing — including 0% APR options",
              "Direct insurance claim assistance",
              "Clean, respectful crews who protect your property",
            ].map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3"
              >
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground">{item}</span>
              </motion.li>
            ))}
          </ul>
          <Link to="/contact">
            <Button className="mt-8 bg-primary text-primary-foreground hover:bg-accent font-heading text-lg px-8 py-6">
              GET YOUR FREE QUOTE
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>

    <BookingForm />
  </Layout>
);

export default About;
