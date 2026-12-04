import { motion } from "framer-motion";
import { MessageCircle, Sparkles } from "lucide-react";
import bannerSectionImg from "../assets/banner-section.png";

const DEFAULT_MEDICAL_EQUIPMENT_IMAGE =
  "https://cdn.pixabay.com/photo/2015/02/26/15/40/doctor-650534_640.jpg";


export default function AdvisoryBannerSection({
  whatsappNumber = "525500000000",
  whatsappMessage = "Hola, aún no decido qué equipo o marca es ideal para mi proyecto y quiero asesoría médica gratuita.",
  equipmentImage = bannerSectionImg,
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
      className="relative py-12 lg:py-20 bg-[#050E1D] text-[#050E1D] overflow-hidden"
    >

      <div
        aria-hidden="true"
        className="pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[360px] rounded-full bg-[#0393D3]/15 blur-[130px] absolute"
      />

      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        {/* Contenedor Principal del Banner */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[28px] bg-[#FFFFFE] p-0 sm:p-0 lg:px-11 shadow-[0_24px_65px_-18px_rgba(0,0,0,0.45)] border border-[#7FC8E9]/40 overflow-hidden"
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
            {/* COLUMNA IZQUIERDA: IMAGEN SIN RECORTES */}
            <motion.div
              initial={{ opacity: 0, x: -18, scale: 0.98 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 mx-auto w-full max-w-[400px] lg:max-w-none"
            >
              <div className="relative w-full overflow-hidden bg-[#FFFFFE]">
                <img
                  src={equipmentImage}
                  alt="Asesoría de equipamiento médico SaludFácil"
                  className="w-full h-auto block object-contain transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#FFFFFE]/35 pointer-events-none" />
              </div>
            </motion.div>

            {/* COLUMNA DERECHA: TEXTO Y BOTÓN WHATSAPP */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <h2
                id="advisory-heading"
                className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[38px] !leading-[1.2] tracking-[-0.025em] text-[#050E1D] max-w-xl"
              >
                ¿Aún no decides qué equipo o marca es{" "}
                <span className="bg-gradient-to-r from-[#0393D3] to-[#EA5728] bg-clip-text text-transparent">
                  ideal para tu proyecto?
                </span>
              </h2>

              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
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
                  className="inline-flex items-center gap-3 bg-[#0393D3] hover:bg-[#027bb3] text-[#FFFFFE] font-display font-bold text-sm px-6 py-3.5 rounded-xl shadow-[0_12px_28px_-6px_rgba(3,147,211,0.45)] transition-all duration-200"
                >
                  <span>Hablar con un asesor médico</span>
                  <MessageCircle className="w-4 h-4 text-[#FFFFFE] fill-[#FFFFFE]/20 shrink-0" />
                </motion.a>
              </div>
            </div>

            
          </div>
        </motion.div>
      </div>
    </section>
  );
}