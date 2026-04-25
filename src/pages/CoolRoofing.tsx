import Layout from "@/components/Layout";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import heroImage from "@/assets/service-cool.jpg";

const CoolRoofing = () => (
  <Layout>
    <ServicePageTemplate
      title="Cool Roofing"
      subtitle="Beat the California Heat — Cut Energy Bills by 40%"
      heroImage={heroImage}
      intro="Cool roofs reflect more sunlight and absorb less heat, keeping your home or business comfortable while slashing cooling costs. From reflective coatings to ENERGY STAR certified materials, we install cool roof systems that meet California's Title 24 requirements and qualify for utility rebates."
      benefits={[
        { title: "Lower Energy Bills", description: "Reduce cooling costs by 20–40% during peak summer months." },
        { title: "Title 24 Compliant", description: "Meets California's strict energy efficiency standards." },
        { title: "Utility Rebates", description: "Qualify for rebates from SoCal Edison, LADWP, and SoCalGas." },
        { title: "Extends Roof Life", description: "Reduced thermal stress means your roof lasts longer." },
        { title: "Indoor Comfort", description: "More even temperatures and less HVAC strain." },
        { title: "Environmental Impact", description: "Reduces urban heat island effect and CO₂ emissions." },
      ]}
      services={[
        "Cool Roof Coating", "Reflective Membrane Installation", "TPO Cool Roofing",
        "PVC Cool Roof Systems", "Acrylic Elastomeric Coating", "Silicone Coating",
        "ENERGY STAR Certified Materials", "Title 24 Compliance", "Cool Tile Installation", "Rebate Application Support",
      ]}
      process={[
        { step: "Audit", description: "Energy audit to identify the best cool roof solution." },
        { step: "Spec", description: "Choose products that qualify for maximum rebates." },
        { step: "Install", description: "Professional application with minimal disruption." },
        { step: "Save", description: "We help you file rebate paperwork and track savings." },
      ]}
    />
  </Layout>
);

export default CoolRoofing;
