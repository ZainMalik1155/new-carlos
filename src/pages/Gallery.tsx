import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// Real project photos
import luxuryHome from "@/assets/luxury-two-story-home.jpg";
import elegantWhite from "@/assets/elegant-white-home.jpg";
import brickShingle from "@/assets/brick-shingle-home.jpg";
import greyShingle from "@/assets/grey-shingle-residential.jpg";
import aerialShingle from "@/assets/aerial-shingle-home.jpg";
import residentialTruck from "@/assets/residential-truck-onsite.jpg";
import shingleRidge from "@/assets/shingle-roof-ridge.jpg";
import shingleCloseup from "@/assets/shingle-roof-closeup.jpg";
import spanishTile from "@/assets/spanish-tile-roof.jpg";
import flatSkylights from "@/assets/flat-roof-skylights.jpg";
import flatDetail from "@/assets/flat-roof-detail.jpg";
import flatUnderlayment from "@/assets/flat-roof-underlayment.jpg";
import flatShingleCombo from "@/assets/flat-shingle-combo.jpg";
import workerFlat from "@/assets/worker-flat-roof.jpg";
import commercialAerial from "@/assets/commercial-aerial-flat.jpg";
import workerMetal from "@/assets/worker-metal-roof-install.jpg";
import metalInstall from "@/assets/metal-roof-installation.jpg";
import crewShingles from "@/assets/crew-installing-shingles.jpg";
import crewShingleInstall from "@/assets/crew-shingle-installation.jpg";
import heroAerial from "@/assets/hero-aerial-luxury.jpg";
import beforeRoof1 from "@/assets/before-roof-1.jpg";
import afterRoof1 from "@/assets/after-roof-1.jpg";
import beforeRoof2 from "@/assets/before-roof-2.jpg";
import afterRoof2 from "@/assets/after-roof-2.jpg";

const projects = {
  residential: [
    { img: luxuryHome, title: "Luxury Two-Story Re-Roof", location: "San Marino" },
    { img: elegantWhite, title: "Elegant White Home Roof", location: "Pasadena" },
    { img: brickShingle, title: "Brick Home Architectural Shingle", location: "Sherman Oaks" },
    { img: greyShingle, title: "Grey Architectural Shingle Install", location: "Burbank" },
    { img: aerialShingle, title: "Aerial Shingle Re-Roof", location: "Glendale" },
    { img: residentialTruck, title: "Full Tear-Off & Install", location: "Pacoima" },
    { img: shingleRidge, title: "Shingle Ridge Detail", location: "La Cañada" },
    { img: spanishTile, title: "Spanish Tile Restoration", location: "South Pasadena" },
    { img: shingleCloseup, title: "Premium Shingle Close-Up", location: "Studio City" },
  ],
  commercial: [
    { img: commercialAerial, title: "Commercial Flat Roof System", location: "Downtown LA" },
    { img: flatSkylights, title: "Flat Roof with Skylights", location: "Van Nuys" },
    { img: flatUnderlayment, title: "Underlayment & Membrane Install", location: "North Hollywood" },
    { img: workerFlat, title: "TPO Membrane Application", location: "Pacoima" },
    { img: flatDetail, title: "Flat Roof Detail Work", location: "Sun Valley" },
    { img: flatShingleCombo, title: "Mixed Flat & Shingle Project", location: "Encino" },
  ],
  metal: [
    { img: workerMetal, title: "Standing Seam Metal Install", location: "Malibu" },
    { img: metalInstall, title: "Metal Panel Roofing", location: "Calabasas" },
    { img: shingleCloseup, title: "Stone-Coated Steel Close-Up", location: "Topanga" },
  ],
  emergency: [
    { img: crewShingles, title: "Storm Damage Crew Response", location: "Northridge" },
    { img: crewShingleInstall, title: "Emergency Shingle Replacement", location: "Sylmar" },
    { img: workerFlat, title: "Flat Roof Leak Repair", location: "Sun Valley" },
    { img: flatDetail, title: "Storm Recovery Detail", location: "Granada Hills" },
  ],
};

const beforeAfter = [
  { before: beforeRoof1, after: afterRoof1, title: "Storm-Damaged Shingles to Premium Architectural Re-Roof" },
  { before: beforeRoof2, after: afterRoof2, title: "Aging Flat Roof to New TPO Cool-Roof System" },
];

const ImageSlider = ({ before, after, title }: { before: string; after: string; title: string }) => {
  const [pos, setPos] = useState(50);
  return (
    <div className="space-y-3">
      <div className="relative aspect-video rounded-xl overflow-hidden shadow-xl select-none">
        {/* AFTER full underneath */}
        <img src={after} alt={`${title} — after`} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        {/* BEFORE clipped on top */}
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
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary border-4 border-background shadow-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 9l-4 3 4 3M16 9l4 3-4 3" /></svg>
          </div>
        </div>
        <span className="absolute top-3 left-3 bg-secondary/85 text-secondary-foreground text-xs font-bold tracking-wider px-3 py-1 rounded-full pointer-events-none">BEFORE</span>
        <span className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs font-bold tracking-wider px-3 py-1 rounded-full pointer-events-none">AFTER</span>
      </div>
      <h3 className="font-heading text-lg font-bold text-center">{title}</h3>
    </div>
  );
};

const ProjectGrid = ({ items }: { items: { img: string; title: string; location: string }[] }) => (
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {items.map((p, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.05 }}
        className="group relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
      >
        <img src={p.img} alt={`${p.title} — Premier Roofing project in ${p.location}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5 text-secondary-foreground">
          <h3 className="font-heading text-xl font-bold">{p.title}</h3>
          <p className="text-sm opacity-80">{p.location}</p>
        </div>
      </motion.div>
    ))}
  </div>
);

const Gallery = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-[45vh] min-h-[350px] flex items-center bg-secondary">
      <div className="absolute inset-0 opacity-50">
        <img src={heroAerial} alt="Aerial view of luxury Southern California home with new roof" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-secondary/80 via-secondary/40 to-transparent" />
      <div className="container relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <span className="inline-block bg-primary/20 border border-primary/40 text-primary-foreground text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            OUR PORTFOLIO
          </span>
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-primary-foreground">
            PROJECT <span className="text-primary">GALLERY</span>
          </h1>
          <p className="text-xl text-primary-foreground/80 mt-4 max-w-2xl mx-auto">
            See the quality of our work across Southern California. 4,000+ roofs and counting.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Before/After */}
    <section className="py-20 bg-muted">
      <div className="container">
        <div className="text-center mb-12">
          <span className="text-primary font-heading font-bold tracking-widest text-sm">TRANSFORMATIONS</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3">
            BEFORE & <span className="text-primary">AFTER</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">Drag the slider to see the difference our team makes.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {beforeAfter.map((b, i) => <ImageSlider key={i} {...b} />)}
        </div>
      </div>
    </section>

    {/* Tabbed gallery */}
    <section className="py-20">
      <div className="container">
        <div className="text-center mb-12">
          <span className="text-primary font-heading font-bold tracking-widest text-sm">RECENT WORK</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3">
            COMPLETED <span className="text-primary">PROJECTS</span>
          </h2>
        </div>
        <Tabs defaultValue="residential" className="w-full">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-2 lg:grid-cols-4 mb-10 h-auto">
            <TabsTrigger value="residential" className="font-heading">Residential</TabsTrigger>
            <TabsTrigger value="commercial" className="font-heading">Commercial</TabsTrigger>
            <TabsTrigger value="metal" className="font-heading">Metal</TabsTrigger>
            <TabsTrigger value="emergency" className="font-heading">Emergency</TabsTrigger>
          </TabsList>
          <TabsContent value="residential"><ProjectGrid items={projects.residential} /></TabsContent>
          <TabsContent value="commercial"><ProjectGrid items={projects.commercial} /></TabsContent>
          <TabsContent value="metal"><ProjectGrid items={projects.metal} /></TabsContent>
          <TabsContent value="emergency"><ProjectGrid items={projects.emergency} /></TabsContent>
        </Tabs>
      </div>
    </section>

    {/* CTA */}
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container text-center">
        <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">READY TO START YOUR PROJECT?</h2>
        <p className="text-lg opacity-90 mb-6 max-w-xl mx-auto">Join the 4,000+ homeowners who trusted Premier Roofing Solutions.</p>
        <Link to="/contact">
          <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/80 font-heading text-lg px-8 py-6">
            GET YOUR FREE QUOTE
          </Button>
        </Link>
      </div>
    </section>
  </Layout>
);

export default Gallery;
