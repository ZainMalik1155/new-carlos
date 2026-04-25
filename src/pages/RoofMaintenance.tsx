import Layout from "@/components/Layout";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import heroImage from "@/assets/service-maintenance.jpg";

const RoofMaintenance = () => (
  <Layout>
    <ServicePageTemplate
      title="Roof Maintenance"
      subtitle="Extend Your Roof's Life with Preventive Care"
      heroImage={heroImage}
      intro="Roof maintenance is the smartest investment you can make for your home. Our preventive maintenance plans are designed to add years to the life of your roof, prevent costly emergency repairs, and keep your warranty valid."
      benefits={[
        { title: "Extend Roof Lifespan", description: "Regular maintenance can add 5–10 years to your roof's service life." },
        { title: "Prevent Emergencies", description: "Catch small issues before they turn into major leaks or damage." },
        { title: "Protect Your Warranty", description: "Most manufacturer warranties require documented maintenance." },
        { title: "Lower Energy Bills", description: "A clean, well-sealed roof improves insulation efficiency." },
        { title: "Priority Service", description: "Maintenance plan members get priority scheduling for any repairs." },
        { title: "Documented History", description: "Maintenance records boost your home's resale value." },
      ]}
      services={[
        "Annual Roof Tune-Up", "Gutter Cleaning", "Debris Removal",
        "Sealant & Caulking Refresh", "Flashing Inspection", "Moss & Algae Treatment",
        "Minor Shingle Repair", "Vent Boot Replacement", "Drainage Cleaning", "Maintenance Plan Subscriptions",
      ]}
      process={[
        { step: "Initial Visit", description: "Baseline inspection to identify current condition." },
        { step: "Tune-Up", description: "Cleaning, minor repairs, and sealant refresh." },
        { step: "Schedule", description: "Set up a recurring maintenance plan that fits your needs." },
        { step: "Track", description: "Detailed records of every visit for warranty protection." },
      ]}
    />
  </Layout>
);

export default RoofMaintenance;
