import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BrandsSection from "./components/BrandsSection";
import SimulatorSection from "./components/SimulatorSection";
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
      </main>
      <Footer />
      <WhatsAppFloat phoneNumber="525500000000" />
    </div>
  );
}