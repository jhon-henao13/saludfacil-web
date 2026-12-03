import { useState } from "react";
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
  const [activeWhatsApp, setActiveWhatsApp] = useState("523319180519");

  return (
    <div className="min-h-screen flex flex-col bg-[#050E1D]">
      <Navbar />
      <main className="flex-grow">
        <Hero whatsappNumber={activeWhatsApp} />
        <BrandsSection />
        <SimulatorSection whatsappNumber={activeWhatsApp} />
        <StrategySection />
        <ProfilesSection whatsappNumber={activeWhatsApp} />
        <AdvisoryBannerSection whatsappNumber={activeWhatsApp} />
        <TestimonialsSection />
        <ApplicationWizard whatsappNumber={activeWhatsApp} />
        <FAQ />
      </main>
      <Footer onSelectAdvisor={(advisor) => setActiveWhatsApp(advisor.waPhone)} />
      <WhatsAppFloat phoneNumber={activeWhatsApp} />
    </div>
  );
}