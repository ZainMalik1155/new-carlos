import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Play, Youtube, ArrowRight } from "lucide-react";
import { videos } from "@/data/videos";

const VideosSection = () => {
  const displayed = videos.slice(0, 3);

  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-1 bg-primary" />
          <span className="text-primary font-heading font-semibold text-sm tracking-widest uppercase">Watch Us Work</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-6xl font-bold"
          >
            FROM OUR <span className="text-primary">YOUTUBE CHANNEL</span>
          </motion.h2>
          <a
            href="https://www.youtube.com/@premierroofingsolutionsinc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary font-heading font-bold hover:gap-3 transition-all"
          >
            <Youtube className="w-5 h-5" /> Visit Channel <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className={`grid gap-6 ${displayed.length === 1 ? "max-w-3xl mx-auto" : "md:grid-cols-2 lg:grid-cols-3"}`}>
          {displayed.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl overflow-hidden bg-muted shadow-lg hover:shadow-2xl transition-all"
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
                <h3 className="font-heading text-lg font-bold mb-1">{v.title}</h3>
                <p className="text-muted-foreground text-sm">{v.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {videos.length > 3 && (
          <div className="text-center mt-10">
            <Link
              to="/videos"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md font-heading font-bold hover:bg-accent transition-colors"
            >
              VIEW ALL VIDEOS <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default VideosSection;
