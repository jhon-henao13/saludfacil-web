import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BrandsSection from "./components/BrandsSection";
import SimulatorSection from "./components/SimulatorSection";
import StrategySection from "./components/StrategySection";
import ProfilesSection from "./components/ProfilesSection";
import AdvisoryBannerSection from "./components/AdvisoryBannerSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ApplicationWizard from "./components/ApplicationWizard";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#050E1D]">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <BrandsSection />
        <SimulatorSection whatsappNumber="525500000000" />
        <StrategySection />
        <ProfilesSection whatsappNumber="525500000000" />
        <AdvisoryBannerSection whatsappNumber="525500000000" />
        <TestimonialsSection />
        <ApplicationWizard whatsappNumber="525500000000" />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppFloat phoneNumber="525500000000" />
    </div>
  );
}