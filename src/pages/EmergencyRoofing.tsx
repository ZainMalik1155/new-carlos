import Layout from "@/components/Layout";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import heroImage from "@/assets/service-emergency.jpg";

const EmergencyRoofing = () => (
  <Layout>
    <ServicePageTemplate
      title="Emergency Roof Repair"
      subtitle="24/7 Emergency Response — On Site Within Hours"
      heroImage={heroImage}
      intro="When disaster strikes, every minute counts. Storm damage, fallen trees, sudden leaks — our emergency response crews are dispatched 24/7 across Southern California to secure your property and prevent further damage. Call now for immediate assistance."
      benefits={[
        { title: "24/7 Availability", description: "Round-the-clock emergency response, including weekends and holidays." },
        { title: "Same-Day Tarping", description: "Emergency tarping to prevent water damage while we plan repairs." },
        { title: "Insurance Assistance", description: "We document everything and work directly with your insurance adjuster." },
        { title: "Rapid Response", description: "On-site within 2–4 hours for emergency calls." },
        { title: "Licensed & Bonded", description: "Fully insured emergency crews with proper safety gear." },
        { title: "Permanent Fix", description: "Temporary stabilization followed by permanent repair." },
      ]}
      services={[
        "Storm Damage Repair", "Fallen Tree Damage", "Emergency Tarping",
        "Active Leak Repair", "Hail Damage Repair", "Wind Damage Repair",
        "Fire Damage Repair", "Insurance Claim Support", "Water Damage Mitigation", "24/7 Hotline",
      ]}
      process={[
        { step: "Call", description: "Reach our 24/7 emergency line — we answer immediately." },
        { step: "Dispatch", description: "Crew dispatched within hours to secure your property." },
        { step: "Stabilize", description: "Emergency tarping and temporary repairs to stop damage." },
        { step: "Restore", description: "Permanent repair coordinated with your insurance." },
      ]}
    />
  </Layout>
);

export default EmergencyRoofing;
