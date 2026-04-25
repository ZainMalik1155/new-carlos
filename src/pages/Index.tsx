import Layout from "@/components/Layout";
import BookingForm from "@/components/BookingForm";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import CertificationsSection from "@/components/home/CertificationsSection";
import ServicesIntroSection from "@/components/home/ServicesIntroSection";
import StatsCounterSection from "@/components/home/StatsCounterSection";
import SafetySection from "@/components/home/SafetySection";
import WhatWeDoSection from "@/components/home/WhatWeDoSection";
import RoofingTypesSection from "@/components/home/RoofingTypesSection";
import ServicesGridSection from "@/components/home/ServicesGridSection";
import FinancingBanner from "@/components/home/FinancingBanner";
import ProjectsSection from "@/components/home/ProjectsSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FAQSection from "@/components/home/FAQSection";
import BlogSection from "@/components/home/BlogSection";
import ContactInfoSection from "@/components/home/ContactInfoSection";
import ServiceAreasSection from "@/components/home/ServiceAreasSection";
import CTABanner from "@/components/home/CTABanner";
import ParallaxSection from "@/components/home/ParallaxSection";
import MarqueeSection from "@/components/home/MarqueeSection";
import VideosSection from "@/components/home/VideosSection";
import ManufacturerPartnersSection from "@/components/home/ManufacturerPartnersSection";
import SpecialtySolutionsSection from "@/components/home/SpecialtySolutionsSection";
import ProcessSection from "@/components/home/ProcessSection";
import PricingSection from "@/components/home/PricingSection";
import VideoScrollSection from "@/components/home/VideoScrollSection";

const Index = () => (
  <Layout>
    <HeroSection />
    <MarqueeSection />
    <CertificationsSection />
    <AboutSection />
    <ServicesIntroSection />
    <StatsCounterSection />
    <SafetySection />
    <WhatWeDoSection />
    <ParallaxSection />
    <RoofingTypesSection />
    <ServicesGridSection />
    <SpecialtySolutionsSection />
    <ProcessSection />
    <ManufacturerPartnersSection />
    <FinancingBanner />
    <PricingSection />
    <ProjectsSection />
    <VideoScrollSection />
    <WhyChooseUsSection />
    <TestimonialsSection />
    <FAQSection />
    <VideosSection />
    <BlogSection />
    <BookingForm />
    <ContactInfoSection />
    <ServiceAreasSection />
    <CTABanner />
  </Layout>
);

export default Index;
