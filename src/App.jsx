import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#060D1A]">
      <Navbar />
      <main className="flex-grow">
        <Hero />
      </main>
      <Footer />
      <WhatsAppFloat phoneNumber="525500000000" />
    </div>
  );
}