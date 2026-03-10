import Navbar from "@/v3/components/Navbar";
import HeroSection from "@/v3/components/HeroSection";
import StatsSection from "@/v3/components/StatsSection";
import FeaturesSection from "@/v3/components/FeaturesSection";
import ExperienceSection from "@/v3/components/ExperienceSection";
import TestimonialSection from "@/v3/components/TestimonialSection";
import MembershipSection from "@/v3/components/MembershipSection";
import CTASection from "@/v3/components/CTASection";
import Footer from "@/v3/components/Footer";

import "../index.css";

const Index = () => {
  return (
    <div className="v3-theme min-h-screen">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <ExperienceSection />
      <TestimonialSection />
      <MembershipSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
