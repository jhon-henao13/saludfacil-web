import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

const navLinks = [
  { label: "Simulador", href: "#simulador" },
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
          ? "bg-[#FFFFFE]/95 backdrop-blur-xl border-b border-slate-200/90 py-3.5 shadow-sm"
          : "bg-[#FFFFFE]/90 backdrop-blur-md border-b border-slate-100 py-5"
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
              className="text-sm font-medium text-slate-600 hover:text-[#0393D3] transition-colors duration-200 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#0393D3] after:transition-all after:duration-300 hover:after:w-full"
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
            <span>Cotizar ahora</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </motion.a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileOpen}
          className="lg:hidden p-2 rounded-xl bg-slate-100 border border-slate-200 text-[#050E1D] hover:bg-slate-200/70 transition-colors"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#FFFFFE] border-b border-slate-200 overflow-hidden shadow-lg"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-slate-700 hover:text-[#0393D3] py-1 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#cotizar"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 bg-[#EA5728] text-[#FFFFFE] font-display font-bold text-sm px-5 py-3 rounded-xl"
              >
                <span>Cotizar ahora</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}