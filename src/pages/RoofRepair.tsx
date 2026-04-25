import Layout from "@/components/Layout";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import roofRepair from "@/assets/roof-repair.jpg";

const RoofRepair = () => (
  <Layout>
    <ServicePageTemplate
      title="Roof Repair"
      subtitle="Protect Your Home with Expert Roof Repair Services"
      heroImage={roofRepair}
      intro="A damaged roof can lead to costly problems if left unaddressed. At Premier Roofing Solutions, our experienced team provides fast, reliable roof repair services to keep your home safe and dry. From minor leaks to major storm damage, we handle it all with precision and care."
      benefits={[
        { title: "Prevent Further Damage", description: "Quick repairs prevent small issues from becoming expensive problems." },
        { title: "Energy Efficiency", description: "A well-maintained roof improves insulation and reduces energy costs." },
        { title: "Curb Appeal", description: "Keep your home looking its best with professional roof repairs." },
        { title: "Expert Diagnostics", description: "We identify the root cause, not just the symptoms." },
        { title: "Quality Materials", description: "Only top-grade materials that match your existing roof." },
        { title: "Warranty Backed", description: "Our repairs come with workmanship guarantees for peace of mind." },
      ]}
      services={[
        "Roof Leak Repair", "Storm Damage Repair", "Shingle Replacement", "Tile Repair",
        "Flashing Repair", "Gutter Repair", "Emergency Repairs", "Roof Patching",
        "Roof Coating", "Preventive Maintenance",
      ]}
      process={[
        { step: "Inspection", description: "Thorough assessment of your roof's condition and damage." },
        { step: "Estimate", description: "Detailed, transparent quote with no hidden fees." },
        { step: "Repair", description: "Professional repair using premium materials." },
        { step: "Final Check", description: "Quality inspection to ensure lasting results." },
      ]}
    />
  </Layout>
);

export default RoofRepair;
