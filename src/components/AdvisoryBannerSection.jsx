import { motion } from "framer-motion";
import { MessageCircle, Sparkles } from "lucide-react";

const DEFAULT_MEDICAL_EQUIPMENT_IMAGE =
  "https://cdn.pixabay.com/photo/2015/02/26/15/40/doctor-650534_640.jpg";

export default function AdvisoryBannerSection({
  whatsappNumber = "525500000000",
  whatsappMessage = "Hola, aún no decido qué equipo o marca es ideal para mi proyecto y quiero asesoría médica gratuita.",
  equipmentImage = DEFAULT_MEDICAL_EQUIPMENT_IMAGE,
  onOpenAdvisory,
}) {
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const handleCtaClick = (e) => {
    if (typeof onOpenAdvisory === "function") {
      e.preventDefault();
      onOpenAdvisory();
    }
  };

  return (
    <section
      id="asesoria-medica"
      aria-labelledby="advisory-heading"
      className="relative py-16 lg:py-24 bg-[#FFFFFE] text-[#FFFFFE] overflow-hidden"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        {/* Contenedor Principal del Banner */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[28px] bg-gradient-to-br from-[#050E1D] via-[#072647] to-[#0393D3] p-6 sm:p-9 lg:px-11 lg:py-32 shadow-[0_26px_70px_-18px_rgba(3,147,211,0.42)] border border-[#7FC8E9]/25 overflow-hidden"
        >
          {/* Luces ambientales decorativas */}
          <div
            aria-hidden="true"
            className="pointer-events-none -top-24 -right-20 w-80 h-80 rounded-full bg-[#7FC8E9]/20 blur-[100px] absolute"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none -bottom-24 left-1/3 w-72 h-72 rounded-full bg-[#EA5728]/15 blur-[110px] absolute"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* COLUMNA IZQUIERDA: IMAGEN INCLINADA DE EQUIPOS MÉDICOS SIN MARCAS */}
            <motion.div
              initial={{ opacity: 0, rotate: -6, scale: 0.94 }}
              whileInView={{ opacity: 1, rotate: -2.5, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 mx-auto w-full max-w-[380px] lg:max-w-none"
            >
              <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full rounded-[22px] overflow-hidden border-2 border-[#FFFFFE]/25 shadow-2xl shadow-black/50 bg-[#050E1D]">
                <img
                  src={equipmentImage}
                  alt="Equipamiento médico clínico sin logotipos de marca"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#050E1D]/35 via-transparent to-[#7FC8E9]/10 pointer-events-none" />
              </div>
            </motion.div>

            {/* COLUMNA DERECHA: TEXTO Y BOTÓN WHATSAPP */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              

              <h2
                id="advisory-heading"
                className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[38px] !leading-[1.2] tracking-[-0.025em] text-[#FFFFFE] max-w-xl"
              >
                ¿Aún no decides qué equipo o marca es{" "}
                <span className="text-[#7FC8E9]">ideal para tu proyecto?</span>
              </h2>

              <p className="mt-4 text-sm sm:text-base text-[#FFFFFE]/80 leading-relaxed max-w-xl">
                No te preocupes. Prueba nuestra asesoría gratuita y descubre la
                opción tecnológica y financiera ideal para ti, de la mano de
                expertos y distribuidores autorizados.
              </p>

              <div className="mt-7">
                <motion.a
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleCtaClick}
                  className="inline-flex items-center gap-3 bg-[#FFFFFE] hover:bg-[#f0f9ff] text-[#050E1D] font-display font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg shadow-black/25 transition-all duration-200"
                >
                  <span>Hablar con un asesor médico</span>
                  <MessageCircle className="w-4 h-4 text-[#0393D3] fill-[#0393D3]/15 shrink-0" />
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}