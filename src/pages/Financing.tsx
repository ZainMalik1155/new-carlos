import Layout from "@/components/Layout";
import BookingForm from "@/components/BookingForm";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle, CreditCard, Calendar, TrendingDown, Shield, Phone } from "lucide-react";
import roofResidential from "@/assets/roof-residential.jpg";

const plans = [
  {
    name: "0% APR",
    period: "12 / 18 / 24 Months",
    desc: "Pay no interest when paid in full within the promotional period.",
    highlight: true,
    features: ["No interest if paid in full", "Quick approval", "No prepayment penalty", "Up to $55,000"],
  },
  {
    name: "Reduced APR",
    period: "Up to 120 Months",
    desc: "Lower monthly payments stretched over a longer term.",
    highlight: false,
    features: ["Fixed low rates", "Predictable payments", "Up to 10-year terms", "Up to $100,000"],
  },
  {
    name: "Same-as-Cash",
    period: "6 / 12 Months",
    desc: "Defer payments and pay the same as cash within the term.",
    highlight: false,
    features: ["No payments first", "No interest if paid", "Fast approval", "Flexible amounts"],
  },
];

const benefits = [
  { icon: TrendingDown, title: "Affordable Monthly Payments", desc: "Get the roof you need today without breaking your budget." },
  { icon: Calendar, title: "Flexible Terms", desc: "Choose from 6 to 120 month terms that fit your finances." },
  { icon: Shield, title: "Trusted Lenders", desc: "We partner with top-rated national financing companies." },
  { icon: CreditCard, title: "Quick Approval", desc: "Most applications approved in minutes, not days." },
];

const Financing = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-[55vh] min-h-[400px] flex items-center">
      <div className="absolute inset-0">
        <img src={roofResidential} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/80 to-secondary/40" />
      </div>
      <div className="container relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
          <span className="inline-block bg-primary/20 border border-primary/40 text-primary-foreground text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            ROOF FINANCING
          </span>
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-primary-foreground leading-tight">
            AFFORDABLE <span className="text-primary">FINANCING</span> FOR YOUR ROOF
          </h1>
          <p className="text-xl text-primary-foreground/80 mt-6 max-w-xl">
            Don't let cost stand between you and a safe, beautiful roof. Get approved in minutes with payments as low as $99/month.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link to="/contact">
              <Button className="bg-primary text-primary-foreground hover:bg-accent font-heading text-lg px-8 py-6">
                APPLY NOW
              </Button>
            </Link>
            <a href="tel:7472497802">
              <Button className="bg-background text-foreground hover:bg-muted font-heading text-lg px-8 py-6">
                <Phone className="mr-2 w-5 h-5" /> (747) 249-7802
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Plans */}
    <section className="py-24 bg-muted">
      <div className="container">
        <div className="text-center mb-16">
          <span className="text-primary font-heading font-bold tracking-widest text-sm">FINANCING OPTIONS</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3">
            CHOOSE YOUR <span className="text-primary">PLAN</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Multiple plans designed to fit any budget. Get your project started without delay.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 ${
                plan.highlight
                  ? "bg-primary text-primary-foreground border-4 border-accent scale-105"
                  : "bg-background"
              }`}
            >
              {plan.highlight && (
                <span className="inline-block bg-secondary text-secondary-foreground text-xs font-heading font-bold px-3 py-1 rounded-full mb-3">
                  MOST POPULAR
                </span>
              )}
              <h3 className="font-heading text-3xl font-bold mb-1">{plan.name}</h3>
              <p className={plan.highlight ? "text-primary-foreground/80 mb-4" : "text-muted-foreground mb-4"}>{plan.period}</p>
              <p className={`mb-6 ${plan.highlight ? "text-primary-foreground/90" : "text-foreground"}`}>{plan.desc}</p>
              <ul className="space-y-2 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.highlight ? "text-primary-foreground" : "text-primary"}`} />
                    <span className={plan.highlight ? "text-primary-foreground" : "text-foreground"}>{f}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="block">
                <Button
                  className={`w-full font-heading ${
                    plan.highlight
                      ? "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      : "bg-primary text-primary-foreground hover:bg-accent"
                  }`}
                >
                  GET PRE-APPROVED
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Benefits */}
    <section className="py-24">
      <div className="container">
        <div className="text-center mb-16">
          <span className="text-primary font-heading font-bold tracking-widest text-sm">WHY FINANCE WITH US</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3">
            EASY, FAST, <span className="text-primary">AFFORDABLE</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <b.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-2">{b.title}</h3>
              <p className="text-muted-foreground text-sm">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* How it works */}
    <section className="py-20 bg-secondary text-secondary-foreground">
      <div className="container">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-center mb-12">
          HOW IT <span className="text-primary">WORKS</span>
        </h2>
        <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {[
            { n: "1", t: "Get a Quote", d: "Free in-home estimate from our team." },
            { n: "2", t: "Apply Online", d: "Quick, secure application — answer in minutes." },
            { n: "3", t: "Choose a Plan", d: "Pick the term and payment that work for you." },
            { n: "4", t: "Start Your Roof", d: "We get to work — you make easy monthly payments." },
          ].map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary text-primary-foreground font-heading text-2xl font-bold flex items-center justify-center">
                {s.n}
              </div>
              <h3 className="font-heading text-xl font-bold mb-2">{s.t}</h3>
              <p className="opacity-80 text-sm">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <BookingForm />
  </Layout>
);

export default Financing;
