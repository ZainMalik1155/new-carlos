import Layout from "@/components/Layout";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import roofCommercial from "@/assets/roof-commercial.jpg";

const CommercialRoofing = () => (
  <Layout>
    <ServicePageTemplate
      title="Commercial Roofing"
      subtitle="Professional Roofing Solutions for Your Business"
      heroImage={roofCommercial}
      intro="Your commercial property deserves roofing that's built to perform. Premier Roofing Solutions provides comprehensive commercial roofing services tailored to your business needs. We minimize downtime, maximize durability, and deliver results that protect your investment."
      benefits={[
        { title: "Durability", description: "Commercial-grade systems built to withstand heavy use and weather." },
        { title: "Energy Savings", description: "Cool roof coatings and efficient materials reduce operating costs." },
        { title: "Code Compliance", description: "All work meets local building codes and safety standards." },
        { title: "Property Value", description: "A quality roof enhances your property's market value." },
        { title: "Minimal Disruption", description: "Efficient project management keeps your business running." },
        { title: "Long-Term Warranty", description: "Extended warranty coverage on all commercial projects." },
      ]}
      services={[
        "Commercial Roof Installation", "Leak Detection & Repair", "Roof Coating Systems",
        "Preventive Maintenance Plans", "Storm Damage Restoration", "Roof Replacement",
        "Metal Roofing", "TPO & EPDM Systems", "Built-Up Roofing (BUR)", "Green Roof Solutions",
      ]}
      process={[
        { step: "Consultation", description: "Understanding your business needs and timeline." },
        { step: "Assessment", description: "Comprehensive roof survey and condition report." },
        { step: "Proposal", description: "Detailed scope of work and transparent pricing." },
        { step: "Execution", description: "Professional installation with quality assurance." },
      ]}
    />
  </Layout>
);

export default CommercialRoofing;
