import Layout from "@/components/Layout";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import heroImage from "@/assets/service-eco.jpg";

const EcoRoofing = () => (
  <Layout>
    <ServicePageTemplate
      title="Eco-Friendly Roofing"
      subtitle="Sustainable Roofing for a Greener Future"
      heroImage={heroImage}
      intro="Make your home part of the climate solution. From recycled-content shingles to living green roofs and solar-integrated systems, our eco-friendly roofing options reduce environmental impact while delivering exceptional performance and lasting value."
      benefits={[
        { title: "Reduced Carbon Footprint", description: "Recycled materials and energy-saving designs lower your emissions." },
        { title: "Stormwater Management", description: "Green roofs absorb rainwater and reduce runoff." },
        { title: "Natural Insulation", description: "Living roofs provide superior thermal performance year-round." },
        { title: "Tax Incentives", description: "Federal and state tax credits available for qualifying systems." },
        { title: "Improved Air Quality", description: "Green roofs filter pollutants and produce oxygen." },
        { title: "Biodiversity Boost", description: "Create habitat for pollinators and urban wildlife." },
      ]}
      services={[
        "Living Green Roofs", "Recycled-Content Shingles", "Solar-Integrated Roofing",
        "Cool Roof Systems", "Rainwater Harvesting Integration", "Sustainable Metal Roofing",
        "Reclaimed Slate Tile", "Energy STAR Certified Products", "LEED Project Support", "Eco Coating Systems",
      ]}
      process={[
        { step: "Vision", description: "Discuss sustainability goals and budget." },
        { step: "Design", description: "Engineer a system that fits your home and climate." },
        { step: "Build", description: "Expert installation by green-certified crews." },
        { step: "Certify", description: "Documentation for tax credits, rebates, and LEED points." },
      ]}
    />
  </Layout>
);

export default EcoRoofing;
