import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Search, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Layout from "@/components/Layout";
import BookingForm from "@/components/BookingForm";
import { locations, slugify } from "@/data/locations";
import roofResidential from "@/assets/roof-residential.jpg";
import roofCommercial from "@/assets/roof-commercial.jpg";
import roofFlat from "@/assets/roof-flat.jpg";
import roofRepair from "@/assets/roof-repair.jpg";

const services = [
  { title: "Roof Repair", image: roofRepair, path: "/services/roof-repair" },
  { title: "Commercial Roofing", image: roofCommercial, path: "/services/commercial-roofing" },
  { title: "Flat Roofing", image: roofFlat, path: "/services/flat-roofing" },
  { title: "Residential Roofing", image: roofResidential, path: "/services/residential-roofing" },
];

const ServiceAreas = () => {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const unique = Array.from(new Set(locations)).sort();
    if (!q) return unique;
    return unique.filter((l) => l.toLowerCase().includes(q));
  }, [query]);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 bg-secondary text-secondary-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={roofResidential} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/40 rounded-full px-4 py-2 mb-6">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold">Coverage Map</span>
            </div>
            <h1 className="font-heading text-5xl md:text-7xl font-bold leading-tight">
              SERVICE <span className="text-primary">AREAS</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl opacity-85 max-w-2xl">
              Premier Roofing Solutions proudly serves <strong className="text-primary">{locations.length}+ communities</strong> across Los Angeles, Ventura, Orange, San Bernardino, Riverside, Kern, and Santa Barbara counties.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search */}
      <section className="py-10 bg-muted border-b">
        <div className="container max-w-2xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your city or neighborhood…"
              className="pl-12 h-14 text-lg bg-background border-2 focus-visible:ring-primary"
            />
          </div>
          <p className="text-sm text-muted-foreground mt-3 text-center">
            Showing <strong className="text-primary">{filtered.length}</strong> service areas
          </p>
        </div>
      </section>

      {/* Locations grid */}
      <section className="py-16">
        <div className="container">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-muted-foreground mb-6">No areas found for "{query}".</p>
              <a href="tel:7472497802">
                <Button className="bg-primary text-primary-foreground hover:bg-accent">
                  <Phone className="w-4 h-4 mr-2" /> Call Us — We Likely Cover You
                </Button>
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {filtered.map((area, i) => (
                <motion.div
                  key={area}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(i * 0.01, 0.3) }}
                >
                  <Link
                    to={`/service-areas/${slugify(area)}`}
                    className="group flex items-center gap-2 bg-muted hover:bg-primary hover:text-primary-foreground p-4 rounded-xl border border-transparent hover:border-primary hover:-translate-y-0.5 hover:shadow-lg transition-all"
                  >
                    <MapPin className="w-4 h-4 text-primary group-hover:text-primary-foreground flex-shrink-0" />
                    <span className="text-sm font-semibold truncate">Roofing Services {area}, CA</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-muted">
        <div className="container">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-center mb-12">
            SERVICES WE <span className="text-primary">OFFER</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Link to={s.path} className="group block overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all">
                  <div className="overflow-hidden">
                    <img src={s.image} alt={s.title} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  </div>
                  <div className="p-5 bg-background">
                    <h3 className="font-heading font-bold text-lg">{s.title}</h3>
                    <span className="text-primary text-sm font-semibold flex items-center gap-1 mt-2 group-hover:gap-2 transition-all">
                      Learn More <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <BookingForm />
    </Layout>
  );
};

export default ServiceAreas;
