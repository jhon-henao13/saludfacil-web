import { motion } from "framer-motion";
import { Shield } from "lucide-react";

// Importación de los logos reales desde src/assets/brands/
import icanLogo from "../assets/brands/ican-oncology.png";
import gubiaLogo from "../assets/brands/lab-gubia.png";
import medicinaNuclearLogo from "../assets/brands/medicina-nuclear.png";
import radiodiagnosticoLogo from "../assets/brands/radio-oaxaca.png";
import santoyoLogo from "../assets/brands/santoyo-gabiente.png";

const DEFAULT_PRESS_BRANDS = [
  {
    id: "brand-1",
    name: "iCan Oncology Center",
    logoSrc: icanLogo,
  },
  {
    id: "brand-2",
    name: "Laboratorios Gubia",
    logoSrc: gubiaLogo,
  },
  {
    id: "brand-3",
    name: "Medicina Nuclear de Veracruz",
    logoSrc: medicinaNuclearLogo,
  },
  {
    id: "brand-4",
    name: "RadioDiagnóstico de Oaxaca",
    logoSrc: radiodiagnosticoLogo,
  },
  {
    id: "brand-5",
    name: "Santoyo Gabinete Radiológico",
    logoSrc: santoyoLogo,
  },
];

const DEFAULT_TRUSTED_CLIENTS = [
  { id: "client-1", name: "iCan Oncology Center", accent: "#0393D3" },
  { id: "client-2", name: "Laboratorios Gubia", accent: "#EA5728" },
  { id: "client-3", name: "Medicina Nuclear de Veracruz", accent: "#0393D3" },
  { id: "client-4", name: "RadioDiagnóstico de Oaxaca", accent: "#7FC8E9" },
  { id: "client-5", name: "Santoyo Gabinete Radiológico", accent: "#0393D3" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

function BrandSlot({ item }) {
  if (item.logoSrc) {
    return (
      <img
        src={item.logoSrc}
        alt={item.name}
        title={item.name}
        className="max-h-16 max-w-[170px] w-auto object-contain mix-blend-multiply grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
      />
    );
  }

  const IconComponent = item.Icon || Shield;

  return (
    <div className="flex items-center gap-1.5 text-slate-600 group-hover:text-[#0393D3] transition-colors duration-300">
      <IconComponent className="w-4 h-4 shrink-0" />
      <span className="font-display font-black text-sm">{item.name}</span>
    </div>
  );
}

export default function BrandsSection({
  pressItems = DEFAULT_PRESS_BRANDS,
  trustedClients = DEFAULT_TRUSTED_CLIENTS,
}) {
  return (
    <section
      id="reconocimientos"
      aria-label="Reconocimientos y clientes que confían"
      className="relative bg-[#FFFFFE] text-slate-800 border-b border-slate-200/80 overflow-hidden"
    >
      {/* Línea superior sutil de transición desde el Hero */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#0393D3]/45 to-transparent"
      />

      {/* Glow decorativo muy sutil en esquinas */}
      <div
        aria-hidden="true"
        className="pointer-events-none -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[180px] rounded-full bg-[#7FC8E9]/15 blur-[90px] absolute"
      />

      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 pt-12 pb-10">
        {/* Encabezado Superior */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="text-[11px] sm:text-xs font-display font-bold tracking-[0.22em] text-slate-400 uppercase">
            Instituciones y centros médicos aliados
          </p>
        </motion.div>

        {/* Grid de Logos (5 columnas en desktop, 1 fila) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-7 gap-x-6 items-center justify-items-center"
        >
          {pressItems.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="group relative h-20 w-full flex items-center justify-center rounded-xl px-4 hover:bg-slate-50/90 border border-transparent hover:border-[#7FC8E9]/35 transition-all duration-300 cursor-default"
            >
              <BrandSlot item={item} />
            </motion.div>
          ))}
        </motion.div>

        {/* Separador Horizontal */}
        <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        {/* Fila Inferior: Confían en nosotros */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row items-center justify-center gap-5 md:gap-9"
        >
          <span className="text-[11px] sm:text-xs font-display font-extrabold tracking-[0.18em] text-[#0393D3] uppercase whitespace-nowrap">
            Confían en nosotros:
          </span>

          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3.5">
            {trustedClients.map((client) => (
              <motion.div
                key={client.id}
                whileHover={{ y: -2, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="group inline-flex items-center gap-2.5 px-2.5 py-1 rounded-lg hover:bg-[#0393D3]/[0.05] transition-colors duration-200 cursor-default"
              >
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full shrink-0 transition-transform duration-300 group-hover:scale-125"
                  style={{ backgroundColor: client.accent || "#0393D3" }}
                />
                <span className="font-display font-bold text-sm text-slate-700 group-hover:text-[#0393D3] transition-colors">
                  {client.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}