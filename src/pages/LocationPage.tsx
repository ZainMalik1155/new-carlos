import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Phone, ArrowRight, CheckCircle, Shield, Clock, Award } from "lucide-react";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import BookingForm from "@/components/BookingForm";
import { Button } from "@/components/ui/button";
import { locationFromSlug, locations, slugify } from "@/data/locations";
import roofResidential from "@/assets/roof-residential.jpg";
import roofCommercial from "@/assets/roof-commercial.jpg";
import roofRepair from "@/assets/roof-repair.jpg";
import roofFlat from "@/assets/roof-flat.jpg";

const services = [
  { title: "Roof Repair", path: "/services/roof-repair", image: roofRepair },
  { title: "Roof Replacement", path: "/services/roof-replacement", image: roofResidential },
  { title: "Commercial Roofing", path: "/services/commercial-roofing", image: roofCommercial },
  { title: "Flat Roofing", path: "/services/flat-roofing", image: roofFlat },
];

const benefits = [
  { icon: Shield, title: "Local & Licensed", desc: "Fully licensed CA contractors serving your neighborhood." },
  { icon: Clock, title: "Fast Response", desc: "Same-day estimates and 24/7 emergency support." },
  { icon: Award, title: "Top Materials", desc: "GAF Master Elite — premium shingles, tile, and metal." },
  { icon: CheckCircle, title: "Warranty Backed", desc: "Lifetime workmanship and manufacturer warranties." },
];

const LocationPage = () => {
  const { slug } = useParams();
  const city = slug ? locationFromSlug(slug) : null;

  if (!city) return <Navigate to="/service-areas" replace />;

  const nearby = locations.filter((l) => l !== city).sort(() => 0.5 - Math.random()).slice(0, 12);

  const canonical = `/service-areas/${slug}`;
  const title = `Roofing Services ${city}, CA | Premier Roofing Solutions`;
  const description = `Top-rated roofing contractor in ${city}, California. Free estimates, 24/7 emergency service, GAF Master Elite certified. Call (747) 249-7802 for repair, replacement & inspection.`;

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    name: `Premier Roofing Solutions — ${city}`,
    image: "https://premierroofingsolutions.com/og-default.jpg",
    "@id": `https://premierroofingsolutions.com${canonical}`,
    url: `https://premierroofingsolutions.com${canonical}`,
    telephone: "+1-747-249-7802",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: city,
      addressRegion: "CA",
      addressCountry: "US",
    },
    areaServed: { "@type": "City", name: city },
    aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "250" },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://premierroofingsolutions.com/" },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://premierroofingsolutions.com/service-areas" },
      { "@type": "ListItem", position: 3, name: `${city}, CA`, item: `https://premierroofingsolutions.com${canonical}` },
    ],
  };

  return (
    <Layout>
      <SEO
        title={title}
        description={description}
        canonical={canonical}
        jsonLd={[localBusinessSchema, breadcrumbSchema]}
      />
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[450px] flex items-center">
        <img src={roofResidential} alt={`Roofing in ${city}, CA`} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/80 to-secondary/40" />
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/40 rounded-full px-4 py-2 mb-6">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-primary-foreground/90 text-sm font-semibold">{city}, California</span>
            </div>
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight">
              ROOFING SERVICES<br />
              <span className="text-primary">{city.toUpperCase()}, CA</span>
            </h1>
            <p className="text-primary-foreground/85 text-lg md:text-xl mt-6 max-w-2xl">
              Premier Roofing Solutions is the trusted local roofing contractor in {city}. From repairs to full replacements — we deliver quality that lasts.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link to="/contact">
                <Button className="bg-primary text-primary-foreground font-heading text-lg px-8 py-6 hover:bg-accent shadow-xl">
                  GET FREE QUOTE <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <a href="tel:7472497802">
                <Button className="bg-background text-foreground font-heading text-lg px-8 py-6 hover:bg-background/90 shadow-xl">
                  <Phone className="mr-2 w-5 h-5" /> (747) 249-7802
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20">
        <div className="container max-w-4xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-1 bg-primary" />
            <span className="text-primary font-heading font-semibold text-sm tracking-widest uppercase">Local Experts</span>
          </div>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">
            YOUR TRUSTED ROOFER IN <span className="text-primary">{city.toUpperCase()}</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-4">
            For over a decade, Premier Roofing Solutions has been the go-to roofing contractor for homeowners and businesses in {city}, California. We understand the unique climate challenges of the area — from intense sun and heat to occasional storms — and we build roofs that stand up to all of it.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Whether you need a quick repair, a full roof replacement, regular maintenance, or 24/7 emergency service, our local crew is ready to help. We're licensed, bonded, insured, and GAF Master Elite certified — a designation held by less than 2% of roofing contractors in the United States.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-muted">
        <div className="container">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-center mb-14">
            WHY {city.toUpperCase()} CHOOSES <span className="text-primary">PREMIER</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <motion.div key={b.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-background p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 border-t-4 border-primary transition-all">
                <b.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-heading text-xl font-bold mb-2">{b.title}</h3>
                <p className="text-muted-foreground text-sm">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Available */}
      <section className="py-20">
        <div className="container">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-center mb-14">
            SERVICES IN <span className="text-primary">{city.toUpperCase()}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <Link to={s.path} className="group block overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all">
                  <div className="overflow-hidden">
                    <img src={s.image} alt={s.title} className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  </div>
                  <div className="p-5 bg-background">
                    <h3 className="font-heading font-bold text-lg">{s.title}</h3>
                    <span className="text-primary text-sm font-semibold flex items-center gap-1 mt-2 group-hover:gap-2 transition-all">
                      Learn More <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Areas */}
      <section className="py-20 bg-muted">
        <div className="container">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-center mb-4">
            NEARBY <span className="text-primary">AREAS WE SERVE</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12">Premier Roofing Solutions also serves these surrounding communities</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-w-5xl mx-auto">
            {nearby.map((n) => (
              <Link key={n} to={`/service-areas/${slugify(n)}`} className="flex items-center gap-2 bg-background p-4 rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors border border-transparent hover:border-primary group">
                <MapPin className="w-4 h-4 text-primary group-hover:text-primary-foreground flex-shrink-0" />
                <span className="text-sm font-semibold">{n}, CA</span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/service-areas">
              <Button className="bg-primary text-primary-foreground font-heading hover:bg-accent">
                VIEW ALL SERVICE AREAS <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <BookingForm />
    </Layout>
  );
};

export default LocationPage;
