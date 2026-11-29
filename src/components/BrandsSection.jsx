import { motion } from "framer-motion";
import { Shield, Tv, Globe, GraduationCap, Building2, Newspaper, Cpu, Award } from "lucide-react";

/**
 * Logos placeholder de ejemplo (reemplaza `logoSrc` por tus imágenes reales importadas desde ../assets/...
 * o pasa tu propio prop `pressItems` y `trustedClients` desde App.jsx).
 */
const DEFAULT_PRESS_BRANDS = [
  {
    id: "press-1",
    name: "Entrepreneur",
    subtitle: "MEDIA",
    badgeStyle: "box",
    Icon: Newspaper,
    logoSrc: null,
  },
  {
    id: "press-2",
    name: "Televisa",
    subtitle: "BROADCAST",
    badgeStyle: "pill",
    Icon: Tv,
    logoSrc: null,
  },
  {
    id: "press-3",
    name: "ASHOKA",
    subtitle: "Everyone a Changemaker",
    badgeStyle: "stacked",
    Icon: Globe,
    logoSrc: null,
  },
  {
    id: "press-4",
    name: "TV AZTECA",
    subtitle: "NETWORK",
    badgeStyle: "clean",
    Icon: Tv,
    logoSrc: null,
  },
  {
    id: "press-5",
    name: "HARVARD",
    subtitle: "BUSINESS SCHOOL",
    badgeStyle: "shield",
    Icon: GraduationCap,
    logoSrc: null,
  },
  {
    id: "press-6",
    name: "Forbes",
    subtitle: "EDITORIAL",
    badgeStyle: "serif",
    Icon: Award,
    logoSrc: null,
  },
  {
    id: "press-7",
    name: "EL ECONOMISTA",
    subtitle: "FINANZAS",
    badgeStyle: "tracked",
    Icon: Building2,
    logoSrc: null,
  },
  {
    id: "press-8",
    name: "El Financiero",
    subtitle: "MERCADOS",
    badgeStyle: "outline",
    Icon: Newspaper,
    logoSrc: null,
  },
  {
    id: "press-9",
    name: "TechCrunch",
    subtitle: "INNOVATION",
    badgeStyle: "tech",
    Icon: Cpu,
    logoSrc: null,
  },
  {
    id: "press-10",
    name: "AMSOFAC MX",
    subtitle: "ASOCIACIÓN",
    badgeStyle: "assoc",
    Icon: Shield,
    logoSrc: null,
  },
];

const DEFAULT_TRUSTED_CLIENTS = [
  { id: "client-1", name: "iCan Oncology Center", accent: "#0393D3" },
  { id: "client-2", name: "iCan Home", accent: "#7FC8E9" },
  { id: "client-3", name: "Laboratorios Gubia", accent: "#0393D3" },
  { id: "client-4", name: "Gubia Medical", accent: "#EA5728" },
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
  // Si ya tienes el logo real, pásalo en item.logoSrc y se renderizará automáticamente
  if (item.logoSrc) {
    return (
      <img
        src={item.logoSrc}
        alt={item.name}
        className="max-h-9 w-auto object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
      />
    );
  }

  const IconComponent = item.Icon || Shield;

  switch (item.badgeStyle) {
    case "box":
      return (
        <div className="px-4 py-2 rounded-lg bg-slate-100/90 border border-slate-200/80 group-hover:bg-[#0393D3]/10 group-hover:border-[#0393D3]/40 transition-all duration-300">
          <span className="font-serif font-bold text-sm sm:text-[15px] tracking-tight text-slate-600 group-hover:text-[#0393D3] transition-colors">
            {item.name}
          </span>
        </div>
      );

    case "pill":
      return (
        <div className="flex flex-col items-center gap-1 text-slate-500 group-hover:text-[#0393D3] transition-colors duration-300">
          <span className="inline-flex items-center justify-center w-8 h-4 rounded-full border border-current">
            <span className="w-2.5 h-2.5 rounded-full bg-current" />
          </span>
          <span className="font-display font-bold text-xs tracking-tight">
            {item.name}
          </span>
        </div>
      );

    case "stacked":
      return (
        <div className="flex flex-col items-center text-center leading-none">
          <span className="font-display font-extrabold text-sm tracking-[0.14em] text-slate-600 group-hover:text-[#0393D3] transition-colors">
            {item.name}
          </span>
          <span className="mt-1 text-[9px] font-medium tracking-wide text-slate-400 group-hover:text-slate-600 transition-colors">
            {item.subtitle}
          </span>
        </div>
      );

    case "shield":
      return (
        <div className="flex items-center gap-2 text-slate-500 group-hover:text-[#0393D3] transition-colors duration-300">
          <IconComponent className="w-5 h-5 shrink-0 stroke-[1.8]" />
          <div className="flex flex-col text-left leading-tight">
            <span className="font-display font-bold text-[10px] tracking-[0.12em]">
              {item.name}
            </span>
            <span className="text-[8px] font-semibold tracking-[0.1em] text-slate-400 group-hover:text-[#7FC8E9] transition-colors">
              {item.subtitle}
            </span>
          </div>
        </div>
      );

    case "serif":
      return (
        <span className="font-serif font-extrabold text-lg sm:text-xl tracking-tight text-slate-600 group-hover:text-[#0393D3] transition-colors duration-300">
          {item.name}
        </span>
      );

    case "tracked":
      return (
        <span className="font-serif font-semibold text-xs sm:text-[13px] tracking-[0.16em] text-slate-500 group-hover:text-[#0393D3] transition-colors duration-300 uppercase">
          {item.name}
        </span>
      );

    case "outline":
      return (
        <div className="px-3.5 py-1.5 rounded-md border border-slate-300/90 group-hover:border-[#0393D3] group-hover:bg-[#0393D3]/5 transition-all duration-300">
          <span className="font-serif font-bold text-xs sm:text-sm text-slate-600 group-hover:text-[#0393D3] transition-colors">
            {item.name}
          </span>
        </div>
      );

    case "tech":
      return (
        <div className="flex items-center gap-1.5 text-slate-500 group-hover:text-[#EA5728] transition-colors duration-300">
          <span className="font-display font-black text-base tracking-tighter">
            TC
          </span>
          <span className="font-display font-semibold text-sm tracking-tight">
            {item.name}
          </span>
        </div>
      );

    case "assoc":
      return (
        <div className="flex items-center gap-2 text-slate-500 group-hover:text-[#0393D3] transition-colors duration-300">
          <span className="w-6 h-6 rounded-md bg-[#7FC8E9]/20 border border-[#7FC8E9]/40 flex items-center justify-center text-[#0393D3]">
            <IconComponent className="w-3.5 h-3.5" />
          </span>
          <span className="font-display font-extrabold text-xs tracking-wider">
            {item.name}
          </span>
        </div>
      );

    default:
      return (
        <div className="flex items-center gap-1.5 text-slate-600 group-hover:text-[#0393D3] transition-colors duration-300">
          <span className="font-display font-black text-sm">{item.name}</span>
        </div>
      );
  }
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
            Hemos participado y somos reconocidos en
          </p>
        </motion.div>

        {/* Grid de Medios / Instituciones (5 columnas en desktop, 2 filas) */}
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
              className="group relative h-14 w-full flex items-center justify-center rounded-xl px-3 hover:bg-slate-50/90 border border-transparent hover:border-[#7FC8E9]/35 transition-all duration-300 cursor-default"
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