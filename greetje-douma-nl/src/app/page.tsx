import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import StatsSection from "../components/StatsSection";
import AboutSection from "../components/AboutSection";
import BenefitsSection from "../components/BenefitsSection";
import TestimonialsSection from "../components/TestimonialsSection";
import OervoedinSection from "../components/OervoedinSection";
import ServicesSection from "../components/ServicesSection";
import FAQSection from "../components/FAQSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <StatsSection />
        <AboutSection />
        <BenefitsSection />
        <TestimonialsSection />
        <OervoedinSection />
        <ServicesSection />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}
