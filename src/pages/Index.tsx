import { useVisitorId } from "@/lib/visitor";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MembershipsSection from "@/components/MembershipsSection";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import PartnersSection from "@/components/PartnersSection";
import ScrollReveal from "@/components/ScrollReveal";
import CategoriesSection from "@/components/CategoriesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import LifestyleSection from "@/components/LifestyleSection";
import TrustSection from "@/components/TrustSection";
import { useRedirectListener } from "@/hooks/useRedirectListener";
import { useVisitorPresence } from "@/hooks/useVisitorPresence";

const Index = () => {
  const visitorId = useVisitorId();
  useRedirectListener(visitorId);
  useVisitorPresence(visitorId);
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ScrollReveal delay={50} yOffset={44}>
        <MembershipsSection />
      </ScrollReveal>
      <ScrollReveal delay={70} yOffset={44}>
        <CategoriesSection />
      </ScrollReveal>
      <ScrollReveal delay={70} yOffset={44}>
        <FeaturesSection />
      </ScrollReveal>
      <ScrollReveal delay={70} yOffset={44}>
        <HowItWorksSection />
      </ScrollReveal>
      <ScrollReveal delay={70} yOffset={44}>
        <LifestyleSection />
      </ScrollReveal>
      <ScrollReveal delay={70} yOffset={44}>
        <TestimonialsSection />
      </ScrollReveal>
      <ScrollReveal delay={70} yOffset={44}>
        <TrustSection />
      </ScrollReveal>
      <ScrollReveal delay={70} yOffset={44}>
        <PartnersSection />
      </ScrollReveal>
      <ScrollReveal delay={70} yOffset={44}>
        <FAQSection />
      </ScrollReveal>
      <Footer />
    </div>
  );
};

export default Index;
