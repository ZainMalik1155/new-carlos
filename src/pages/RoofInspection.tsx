import Layout from "@/components/Layout";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import heroImage from "@/assets/service-inspection.jpg";

const RoofInspection = () => (
  <Layout>
    <ServicePageTemplate
      title="Roof Inspection"
      subtitle="Comprehensive Roof Inspections by Certified Experts"
      heroImage={heroImage}
      intro="Catch small problems before they become expensive disasters. Our certified inspectors perform a complete 25-point assessment of your roof — from shingles and flashing to ventilation and structural integrity — and deliver a clear, photo-documented report you can actually use."
      benefits={[
        { title: "25-Point Inspection", description: "Detailed checklist covering every component of your roofing system." },
        { title: "Photo Documentation", description: "High-resolution images of every area we inspect, attached to your report." },
        { title: "Honest Assessment", description: "We tell you exactly what your roof needs — and what it doesn't." },
        { title: "Insurance Ready", description: "Reports formatted to support insurance claims and real estate transactions." },
        { title: "Free Estimates", description: "Complimentary inspection and quote with every consultation." },
        { title: "Same-Week Scheduling", description: "Most inspections completed within 3 business days of your call." },
      ]}
      services={[
        "Pre-Purchase Inspection", "Annual Maintenance Inspection", "Storm Damage Inspection",
        "Insurance Claim Inspection", "Drone Aerial Inspection", "Infrared Leak Detection",
        "Attic & Ventilation Check", "Flashing & Seal Review", "Gutter System Inspection", "Written Photo Report",
      ]}
      process={[
        { step: "Schedule", description: "Book online or by phone — we'll confirm within hours." },
        { step: "Inspect", description: "Thorough on-site evaluation by a certified inspector." },
        { step: "Report", description: "Detailed digital report with photos and recommendations." },
        { step: "Plan", description: "Custom action plan with transparent pricing." },
      ]}
    />
  </Layout>
);

export default RoofInspection;
