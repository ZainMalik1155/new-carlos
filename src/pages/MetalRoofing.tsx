import Layout from "@/components/Layout";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import heroImage from "@/assets/service-metal.jpg";

const MetalRoofing = () => (
  <Layout>
    <ServicePageTemplate
      title="Metal Roofing"
      subtitle="Premium Metal Roofs Built to Last 50+ Years"
      heroImage={heroImage}
      intro="Metal roofs combine unmatched durability with stunning curb appeal. Whether you want sleek standing seam panels for a modern home or classic stone-coated steel that mimics traditional shingles, our certified installers deliver a roof engineered for California's climate — from coastal salt air to inland heat."
      benefits={[
        { title: "50+ Year Lifespan", description: "Properly installed metal roofs last 2–3 times longer than asphalt shingles." },
        { title: "Energy Efficient", description: "Reflective coatings cut cooling costs by up to 40%." },
        { title: "Fire Class A Rated", description: "The highest fire-resistance rating available — critical for California homes." },
        { title: "Wind Resistant", description: "Engineered to withstand winds up to 140+ mph." },
        { title: "Low Maintenance", description: "No cracking, warping, or rotting — just decades of beauty." },
        { title: "Eco-Friendly", description: "100% recyclable and often made from recycled materials." },
      ]}
      services={[
        "Standing Seam Metal Roofing", "Stone-Coated Steel", "Metal Shingles",
        "Corrugated Metal Panels", "Copper Roofing", "Aluminum Roofing",
        "Metal Roof Coating", "Metal Roof Repair", "Solar-Ready Metal Systems", "Custom Color Matching",
      ]}
      process={[
        { step: "Design", description: "Choose profile, color, and finish to match your home." },
        { step: "Measure", description: "Precise digital measurements ensure perfect fit." },
        { step: "Install", description: "Certified crews complete most homes in 3–5 days." },
        { step: "Warranty", description: "Lifetime material + 25-year workmanship coverage." },
      ]}
    />
  </Layout>
);

export default MetalRoofing;
