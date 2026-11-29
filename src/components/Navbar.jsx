import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

const navLinks = [
  { label: "Simulador Fiscal", href: "#simulador" },
  { label: "Perfiles", href: "#perfiles" },
  { label: "Comparativa", href: "#comparativa" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Preguntas", href: "#preguntas" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050E1D]/90 backdrop-blur-xl border-b border-[#7FC8E9]/15 py-3.5 shadow-lg shadow-black/30"
          : "bg-transparent py-7"
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <img
            src={logo}
            alt="SaludFácil Leasing Médico B2B"
            className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-[#FFFFFE]/80 hover:text-[#FFFFFE] transition-colors duration-200 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#0393D3] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center">
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            href="#cotizar"
            className="inline-flex items-center gap-2 bg-[#EA5728] hover:bg-[#d64a1d] text-[#FFFFFE] font-display font-bold text-sm px-5 py-2.5 rounded-xl shadow-glow-orange transition-colors duration-200"
          >
            <span>Cotizar en 15 Días</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </motion.a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Abrir menú"
          className="lg:hidden p-2 rounded-xl bg-white/5 border border-[#7FC8E9]/20 text-[#FFFFFE]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#071326]/95 backdrop-blur-xl border-b border-[#7FC8E9]/15 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-[#FFFFFE]/90 hover:text-[#7FC8E9] py-1 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#cotizar"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 bg-[#EA5728] text-[#FFFFFE] font-display font-bold text-sm px-5 py-3 rounded-xl"
              >
                <span>Cotizar en 15 Días</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}