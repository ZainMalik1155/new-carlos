import { motion } from "framer-motion";
import { Youtube, Play } from "lucide-react";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import BookingForm from "@/components/BookingForm";
import { videos } from "@/data/videos";

const Videos = () => (
  <Layout>
    <SEO
      title="Roofing Videos | Premier Roofing Solutions YouTube"
      description="Watch real roofing projects, expert tips, and behind-the-scenes work from Premier Roofing Solutions across Southern California."
      canonical="/videos"
    />
    <section className="bg-secondary text-secondary-foreground py-24">
      <div className="container text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <span className="inline-flex items-center gap-2 bg-primary/20 border border-primary/40 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            <Youtube className="w-4 h-4" /> VIDEO LIBRARY
          </span>
          <h1 className="font-heading text-5xl md:text-7xl font-bold">
            ROOFING <span className="text-primary">IN ACTION</span>
          </h1>
          <p className="text-xl opacity-80 mt-4 max-w-2xl mx-auto">
            Real projects. Real crews. Real results — straight from our YouTube channel.
          </p>
        </motion.div>
      </div>
    </section>

    <section className="py-20">
      <div className="container">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((v, i) => (
            <motion.article
              key={v.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i * 0.05, 0.4) }}
              className="rounded-2xl overflow-hidden bg-muted shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="relative aspect-video overflow-hidden bg-secondary">
                <iframe
                  src={`https://www.youtube.com/embed/${v.id}?rel=0`}
                  title={v.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full border-0"
                />
              </div>
              <div className="p-5">
                {v.category && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-primary uppercase tracking-wider mb-2">
                    <Play className="w-3 h-3" /> {v.category}
                  </span>
                )}
                <h2 className="font-heading text-lg font-bold mb-1">{v.title}</h2>
                <p className="text-muted-foreground text-sm">{v.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>

    <BookingForm />
  </Layout>
);

export default Videos;
