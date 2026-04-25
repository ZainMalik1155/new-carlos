import { useState } from "react";
import { motion } from "framer-motion";
import luxuryHome from "@/assets/luxury-two-story-home.jpg";
import elegantWhite from "@/assets/elegant-white-home.jpg";
import spanishTile from "@/assets/spanish-tile-roof.jpg";
import commercialAerial from "@/assets/commercial-aerial-flat.jpg";
import beforeRoof1 from "@/assets/before-roof-1.jpg";
import afterRoof1 from "@/assets/after-roof-1.jpg";
import beforeRoof2 from "@/assets/before-roof-2.jpg";
import afterRoof2 from "@/assets/after-roof-2.jpg";

const projects = [
  { title: "Architectural Shingle Re-Roof", location: "Sherman Oaks, CA", image: luxuryHome },
  { title: "Elegant Residential Roof", location: "Pasadena, CA", image: elegantWhite },
  { title: "Spanish Tile Restoration", location: "Burbank, CA", image: spanishTile },
  { title: "Commercial Flat Re-Roof", location: "Glendale, CA", image: commercialAerial },
];

const beforeAfter = [
  { title: "Storm-Damaged Shingles to Premium Architectural Re-Roof", location: "San Fernando Valley, CA", before: beforeRoof1, after: afterRoof1 },
  { title: "Aging Flat Roof to New TPO Cool-Roof System", location: "Los Angeles, CA", before: beforeRoof2, after: afterRoof2 },
];

const ImageSlider = ({ before, after, title }: { before: string; after: string; title: string }) => {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative w-full h-80 md:h-96 rounded-xl overflow-hidden shadow-xl select-none">
      <img src={after} alt={`${title} — after`} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={before} alt={`${title} — before`} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Drag to compare before and after"
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
      />
      <div className="absolute top-0 bottom-0 w-1 bg-primary pointer-events-none" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-primary border-4 border-background shadow-lg flex items-center justify-center">
          <svg className="w-5 h-5 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 9l-4 3 4 3M16 9l4 3-4 3" />
          </svg>
        </div>
      </div>
      <span className="absolute top-3 left-3 bg-secondary/85 text-secondary-foreground text-xs font-heading font-bold tracking-wider px-3 py-1 rounded-full pointer-events-none">BEFORE</span>
      <span className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs font-heading font-bold tracking-wider px-3 py-1 rounded-full pointer-events-none">AFTER</span>
    </div>
  );
};

const ProjectsSection = () => (
  <section id="projects" className="py-20 bg-muted">
    <div className="container">
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-heading text-4xl md:text-5xl font-bold text-center mb-4">
        OUR <span className="text-primary">PROJECTS</span>
      </motion.h2>
      <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
        See the quality of our work — drag the slider to compare before and after transformations.
      </p>

      {/* Before/After Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {beforeAfter.map((p, i) => (
          <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
            <ImageSlider before={p.before} after={p.after} title={p.title} />
            <h3 className="font-heading font-bold mt-3 text-lg">{p.title}</h3>
            <p className="text-muted-foreground text-sm">{p.location}</p>
          </motion.div>
        ))}
      </div>

      {/* Project Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {projects.map((p, i) => (
          <motion.div key={p.title} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer">
            <img src={p.image} alt={p.title} className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-0 left-0 p-5">
              <h3 className="font-heading text-lg font-bold text-primary-foreground">{p.title}</h3>
              <p className="text-primary-foreground/70 text-sm">{p.location}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
