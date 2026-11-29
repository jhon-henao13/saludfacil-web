import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat({
  phoneNumber = "525500000000", // Reemplaza con el número real con código de país
  message = "Hola, me gustaría hablar con un asesor sobre arrendamiento médico con SaludFácil.",
}) {
  const [hovered, setHovered] = useState(false);

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hablar con un asesor por WhatsApp"
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.8, duration: 0.5, ease: "easeOut" }}
      whileHover={{ scale: 1.04, y: -3 }}
      whileTap={{ scale: 0.96 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="fixed bottom-6 right-6 z-50 group flex items-center gap-3 bg-[#1ED760] hover:bg-[#19c456] text-[#041815] pl-4 pr-5 py-3.5 rounded-full shadow-[0_12px_32px_-4px_rgba(30,215,96,0.5)] border border-emerald-300/60 transition-colors duration-200"
    >
      {/* Halo animado exterior */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[#1ED760] opacity-25 animate-ping pointer-events-none"
      />

      {/* Indicador de disponibilidad en vivo */}
      <span className="relative flex h-2.5 w-2.5 shrink-0">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#041815] opacity-40" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#041815]" />
      </span>

      {/* Icono WhatsApp */}
      <motion.div
        animate={{ rotate: hovered ? [0, -12, 12, 0] : 0 }}
        transition={{ duration: 0.4 }}
        className="relative flex items-center justify-center"
      >
        <MessageCircle className="w-5 h-5 fill-[#041815] text-[#041815]" />
      </motion.div>

      {/* Texto */}
      <span className="relative font-display font-bold text-sm tracking-tight whitespace-nowrap">
        Hablar con un asesor
      </span>
    </motion.a>
  );
}