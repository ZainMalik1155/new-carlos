import Layout from "@/components/Layout";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import heroImage from "@/assets/service-replacement.jpg";

const RoofReplacement = () => (
  <Layout>
    <ServicePageTemplate
      title="Roof Replacement"
      subtitle="Complete Roof Replacement Done Right the First Time"
      heroImage={heroImage}
      intro="When repairs are no longer enough, a full roof replacement protects your biggest investment for the next 25+ years. We handle everything — tear-off, disposal, structural repairs, and installation — using premium GAF, Owens Corning, and CertainTeed materials."
      benefits={[
        { title: "Manufacturer-Backed Warranty", description: "Up to 25-year workmanship + lifetime material warranties." },
        { title: "Increased Home Value", description: "A new roof returns up to 70% of its cost in resale value." },
        { title: "Lower Insurance Premiums", description: "Many insurers offer discounts for new, code-compliant roofs." },
        { title: "Energy Savings", description: "Modern materials reduce cooling costs by 15–30%." },
        { title: "Solar-Ready", description: "Built to support future solar panel installation." },
        { title: "Financing Available", description: "Flexible payment plans starting at 0% APR." },
      ]}
      services={[
        "Complete Tear-Off & Replacement", "Architectural Shingle Replacement", "Tile Roof Replacement",
        "Metal Roof Replacement", "Flat Roof Replacement", "Decking & Underlayment",
        "Ventilation Upgrades", "Skylight Integration", "Code Upgrade Compliance", "Cleanup & Disposal",
      ]}
      process={[
        { step: "Consultation", description: "Free in-home estimate with material samples." },
        { step: "Tear-Off", description: "Complete removal of old roofing down to the deck." },
        { step: "Install", description: "Premium materials installed to manufacturer specs." },
        { step: "Final Walk", description: "Quality inspection and warranty registration." },
      ]}
    />
  </Layout>
);

export default RoofReplacement;
