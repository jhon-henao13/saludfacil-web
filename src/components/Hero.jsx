import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight, Award } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import heroRight from "../assets/hero-right-2.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero({
  whatsappNumber = "525500000000",
  whatsappMessage = "Hola, me gustaría cotizar equipo médico con SaludFácil.",
}) {
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <section className="relative min-h-screen pt-28 pb-20 lg:pt-36 lg:pb-24 flex items-center overflow-hidden bg-[#FFFFFE]">
      {/* Iluminación ambiental radial sutil sobre fondo blanco */}
      <div
        aria-hidden="true"
        className="pointer-events-none -top-32 -left-32 w-[620px] h-[620px] rounded-full bg-[#7FC8E9]/[0.22] blur-[140px] absolute"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none bottom-10 right-0 w-[480px] h-[480px] rounded-full bg-[#0393D3]/[0.10] blur-[130px] absolute"
      />

      {/* CONTENEDOR GLOBAL: cambia max-w-[1380px] a max-w-7xl o max-w-[1440px] para ajustar amplitud */}
      <div className="relative max-w-[1380px] mx-auto px-5 sm:px-8 w-full">
        {/* PROPORCIÓN DE COLUMNAS: Izquierda (5) vs Derecha (7) para dar mayor anchura a hero-right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* COLUMNA IZQUIERDA (lg:col-span-5) */}
          <div className="lg:col-span-5 flex flex-col items-start">
            {/* Pill Superior */}
            {/* <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.05}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0393D3]/10 border border-[#7FC8E9]/25 backdrop-blur-md mb-7"
            >
              <ShieldCheck className="w-4 h-4 text-[#7FC8E9] shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.08em] text-[#FFFFFE]/90 uppercase">
                Miembros Activos AMSOFAC • +10 Años en Salud
              </span>
            </motion.div> */}

            {/* Título Principal con Degradado Premium */}
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.15}
              className="font-display font-extrabold text-4xl sm:text-5xl xl:text-[54px] leading-[1.08] tracking-[-0.025em] text-[#050E1D]"
            >
              Equipa tu clínica u hospital{" "}
              <span className="bg-gradient-to-r from-[#0393D3] via-[#0277ab] to-[#7FC8E9] bg-clip-text text-transparent">
                sin descapitalizarte.
              </span>
            </motion.h1>

            {/* Subtítulo */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.25}
              className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed"
            >
              Arrendamiento puro{" "}
              <strong className="font-semibold text-[#050E1D]">
                100% deducible
              </strong>{" "}
              desde{" "}
              <span className="font-semibold text-[#0393D3]">$300,000 MXN</span>{" "}
              a plazos de 12 a 60 meses. Aprobación bajo nuestra filosofía del{" "}
              <em className="italic text-[#EA5728] font-semibold">«cómo sí»</em>.
            </motion.p>

            {/* Botones CTA */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.35}
              className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full"
            >
              {/* CTA 1: Simular Cotización */}
              <motion.a
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.98 }}
                href="#simulador"
                className="inline-flex items-center justify-center gap-2.5 bg-[#0393D3] hover:bg-[#0282bc] text-[#FFFFFE] font-display font-bold text-sm sm:text-[15px] px-6 py-4 rounded-xl shadow-glow-blue transition-all duration-200 whitespace-nowrap"
              >
                <span>Simular mi Cotización</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </motion.a>

              {/* CTA 2: WhatsApp con Icono */}
              <motion.a
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-[#0393D3]/40 text-[#050E1D] font-display font-semibold text-sm sm:text-[15px] transition-all duration-200 whitespace-nowrap shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>Hablar por WhatsApp</span>
              </motion.a>

            </motion.div>

            {/* Métricas Inferiores */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.45}
              className="mt-11 pt-7 border-t border-slate-200/90 w-full grid grid-cols-3 gap-4 sm:gap-6"
            >
              <div>
                <div className="font-display font-extrabold text-2xl sm:text-[28px] text-[#050E1D] tracking-tight">
                  10–15{" "}
                  <span className="text-[#0393D3] text-base sm:text-lg font-bold">
                    Días
                  </span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  Aprobación ágil y humana
                </p>
              </div>
              
              <div>
                <div className="font-display font-extrabold text-2xl sm:text-[28px] text-[#050E1D] tracking-tight">
                  <span className="text-[#0393D3]">+</span>10 años
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  Experiencia en salud
                </p>
              </div>
              
              <div>
                <div className="font-display font-extrabold text-2xl sm:text-[28px] text-[#050E1D] tracking-tight">
                  $300<span className="text-[#EA5728]">k</span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  Ticket mínimo agrupable
                </p>
              </div>
            </motion.div>
          </div>

          {/* COLUMNA DERECHA (lg:col-span-7 -> Más ancha y horizontal) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative"
          >
            <div className="relative rounded-[28px] overflow-hidden border border-[#7FC8E9]/25 bg-[#09182E] shadow-2xl shadow-black/60 group">
              {/* CONTENEDOR DE IMAGEN: ajusta h-[440px] sm:h-[490px] lg:h-[520px] según el formato deseado */}
              <div className="relative h-[420px] sm:h-[480px] lg:h-[520px] w-full overflow-hidden">
                <img
                  src={heroRight}
                  alt="Equipamiento médico hospitalario"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050E1D]/80 via-[#050E1D]/15 to-[#050E1D]/45" />
              </div>

              {/* Overlay Superior: Estado de Operación */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-5 left-5 right-5 sm:right-auto bg-[#07152B]/85 backdrop-blur-md border border-[#7FC8E9]/25 rounded-2xl px-4 py-3 flex items-center gap-3.5 shadow-xl"
              >
                <span className="relative flex h-3 w-3 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0393D3] opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#7FC8E9]" />
                </span>
                <div>
                  <p className="text-xs sm:text-sm font-display font-bold text-[#FFFFFE] leading-tight">
                    Estado de Operación: Aprobada (12 días)
                  </p>
                  <p className="text-[11px] text-[#7FC8E9]/90 mt-0.5">
                    Account Manager Asignado • Seguro Incluido
                  </p>
                </div>
              </motion.div>

              {/* Overlay Inferior Izquierdo: Único Badge Semitransparente Horizontal con Borde */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="absolute bottom-5 left-5 inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#050E1D]/65 backdrop-blur-md border border-[#FFFFFE]/25 shadow-xl"
              >
                <div className="w-8 h-8 rounded-xl bg-[#0393D3]/25 border border-[#7FC8E9]/40 flex items-center justify-center text-[#7FC8E9] shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-display font-bold text-[#FFFFFE] tracking-wide">
                  +10 Años.<br />
                  <span className="text-[#7FC8E9] font-medium">
                    Experiencia en salud
                  </span>
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}