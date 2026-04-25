import Layout from "@/components/Layout";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import roofFlat from "@/assets/roof-flat.jpg";

const FlatRoofing = () => (
  <Layout>
    <ServicePageTemplate
      title="Flat Roofing"
      subtitle="Expert Flat Roof Installation, Repair & Maintenance"
      heroImage={roofFlat}
      intro="Flat roofing requires specialized knowledge and techniques. At Premier Roofing Solutions, our team has extensive experience with all types of flat roofing systems. Whether you need a new installation, repair, or ongoing maintenance, we deliver solutions that stand the test of time."
      benefits={[
        { title: "Cost-Effective", description: "Flat roofs typically cost less to install and maintain." },
        { title: "Energy Efficient", description: "Reflective coatings keep buildings cooler in summer." },
        { title: "Easy Maintenance", description: "Simple access makes inspections and repairs straightforward." },
        { title: "Extra Usable Space", description: "Flat roofs can house HVAC systems, solar panels, or green roofs." },
        { title: "Modern Aesthetics", description: "Clean lines and contemporary design appeal." },
        { title: "Drainage Solutions", description: "Proper drainage systems prevent water pooling." },
      ]}
      services={[
        "Flat Roof Installation", "Flat Roof Repair", "Membrane Roofing",
        "TPO Installation", "EPDM Roofing", "Modified Bitumen",
        "Flat Roof Coating", "Ponding Water Solutions", "Drainage Systems", "Preventive Maintenance",
      ]}
      process={[
        { step: "Assessment", description: "Evaluate existing structure and drainage." },
        { step: "Design", description: "Custom solution for your flat roof needs." },
        { step: "Installation", description: "Expert installation with premium materials." },
        { step: "Quality Check", description: "Leak testing and final inspection." },
      ]}
    />
  </Layout>
);

export default FlatRoofing;
