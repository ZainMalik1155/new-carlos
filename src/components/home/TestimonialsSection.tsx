import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  { name: "Maria G.", location: "Pacoima, CA", text: "Premier Roofing fixed our leak in one day. Professional, clean, and affordable. Highly recommend!", rating: 5, date: "2 weeks ago" },
  { name: "James T.", location: "Van Nuys, CA", text: "Best roofing company in the valley! They replaced our entire roof and the quality is outstanding.", rating: 5, date: "1 month ago" },
  { name: "Sandra L.", location: "Burbank, CA", text: "Transparent pricing, no surprises. The crew was respectful and finished on time. Will use again!", rating: 5, date: "3 weeks ago" },
  { name: "Robert K.", location: "Glendale, CA", text: "Called for an emergency repair during a storm. They responded fast and did an excellent job.", rating: 5, date: "2 months ago" },
  { name: "Lisa M.", location: "Sun Valley, CA", text: "Our commercial building needed a complete flat roof overhaul. Premier delivered beyond expectations.", rating: 5, date: "1 month ago" },
  { name: "Carlos R.", location: "North Hollywood, CA", text: "Great communication from start to finish. Fair price and top-quality materials. Five stars!", rating: 5, date: "3 weeks ago" },
  { name: "Angela P.", location: "Sylmar, CA", text: "They did a full tile roof replacement. Beautiful work and the team cleaned everything up perfectly.", rating: 5, date: "1 week ago" },
  { name: "David W.", location: "Northridge, CA", text: "Professional from the estimate through final inspection. Our new roof looks amazing!", rating: 5, date: "2 weeks ago" },
];

const avgRating = (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1);

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const itemsPerView = typeof window !== "undefined" && window.innerWidth >= 1024 ? 3 : typeof window !== "undefined" && window.innerWidth >= 768 ? 2 : 1;
  const maxIndex = Math.max(0, testimonials.length - itemsPerView);

  const next = useCallback(() => {
    setCurrent((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = () => setCurrent((prev) => (prev <= 0 ? maxIndex : prev - 1));

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(next, 4000);
    return () => clearInterval(interval);
  }, [isPaused, next]);

  return (
    <section id="testimonials" className="py-24 bg-muted">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-4">
          <h2 className="font-heading text-4xl md:text-6xl font-bold mb-4">
            WHAT OUR <span className="text-primary">CLIENTS SAY</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="flex items-center gap-1">
              <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
              <span className="font-heading font-bold text-lg">Google Reviews</span>
            </div>
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
              ))}
            </div>
            <span className="font-bold text-primary text-xl">{avgRating}</span>
            <span className="text-muted-foreground text-sm">({testimonials.length} reviews)</span>
          </div>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Don't just take our word for it — hear from our satisfied customers across Los Angeles.
          </p>
        </motion.div>

        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * (100 / itemsPerView)}%)` }}
            >
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 px-3"
                  style={{ width: `${100 / itemsPerView}%` }}
                >
                  <div className="bg-background border border-border rounded-xl p-6 relative h-full shadow-sm hover:shadow-lg transition-shadow">
                    <Quote className="w-8 h-8 text-primary/20 absolute top-4 right-4" />
                    <div className="flex gap-0.5 mb-3">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed italic">"{t.text}"</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-heading font-bold text-sm">{t.name}</p>
                        <p className="text-muted-foreground text-xs">{t.location}</p>
                      </div>
                      <span className="text-muted-foreground/50 text-xs">{t.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 bg-background hover:bg-primary text-foreground hover:text-primary-foreground rounded-full shadow-md"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 bg-background hover:bg-primary text-foreground hover:text-primary-foreground rounded-full shadow-md"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>

          <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? "bg-primary" : "bg-border"}`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors font-heading font-semibold"
          >
            See All Reviews on Google <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
