import Layout from "@/components/Layout";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import roofResidential from "@/assets/roof-residential.jpg";

const ResidentialRoofing = () => (
  <Layout>
    <ServicePageTemplate
      title="Residential Roofing"
      subtitle="Trusted Roofing Services for Your Home"
      heroImage={roofResidential}
      intro="Your home is your biggest investment, and your roof is its first line of defense. Premier Roofing Solutions provides comprehensive residential roofing services, from installations to repairs. We use premium materials and expert craftsmanship to deliver roofs that look great and last for decades."
      benefits={[
        { title: "Local Expertise", description: "We know LA weather and the roofing solutions that work best here." },
        { title: "Quality Craftsmanship", description: "Attention to detail on every shingle, tile, and seam." },
        { title: "Material Variety", description: "Asphalt, tile, metal, slate — we work with them all." },
        { title: "Family-Owned Values", description: "We treat your home like it's our own." },
        { title: "Competitive Pricing", description: "Premium quality at prices that make sense." },
        { title: "Clean Worksite", description: "We leave your property spotless after every job." },
      ]}
      services={[
        "Roof Installation", "Roof Replacement", "Asphalt Shingle Roofing",
        "Tile Roofing", "Metal Roofing", "Slate Roofing",
        "Roof Inspection", "Gutter Installation", "Skylight Installation", "Attic Ventilation",
      ]}
      process={[
        { step: "Free Inspection", description: "Thorough evaluation of your current roof." },
        { step: "Custom Quote", description: "Detailed proposal tailored to your needs and budget." },
        { step: "Expert Install", description: "Licensed crew with premium materials." },
        { step: "Walkthrough", description: "Final inspection with you to ensure satisfaction." },
      ]}
    />
  </Layout>
);

export default ResidentialRoofing;
