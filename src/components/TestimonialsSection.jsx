import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Star, X, Quote } from "lucide-react";

const DEFAULT_TESTIMONIALS = [
  {
    id: "roberto-m",
    name: "Dr. Roberto M.",
    role: "Ginecólogo Obstetra",
    quote:
      "Gracias a Salud Fácil pudimos integrar un nuevo ultrasonido 4D en la clínica sin descapitalizarnos. La deducción fiscal nos ayudó enormemente a fin de año.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=80",
    videoUrl: null, // Ej: "https://www.youtube.com/embed/VIDEO_ID" o mp4
    accent: "#0393D3",
  },
  {
    id: "carlos-t",
    name: "Lic. Carlos T.",
    role: "Director Administrativo, Clínica Sur",
    quote:
      "El proceso de aprobación fue sorprendentemente rápido comparado con el banco. Su Account Manager resolvió todas nuestras dudas institucionales.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=900&q=80",
    videoUrl: null,
    accent: "#0393D3",
  },
  {
    id: "ana-s",
    name: "Dra. Ana S.",
    role: "Radióloga Titular",
    quote:
      "Hicimos un Sale & Lease back de nuestro tomógrafo. Nos capitalizamos inmediatamente para abrir una nueva sucursal y la renta es totalmente deducible.",
    rating: 5,
    image: null, // Muestra fallback elegante sin ícono de imagen rota
    videoUrl: null,
    accent: "#EA5728",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: index * 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function TestimonialsSection({
  testimonials = DEFAULT_TESTIMONIALS,
  onSelectTestimonial,
}) {
  const [activeTestimonial, setActiveTestimonial] = useState(null);

  const handleOpenVideo = (item) => {
    if (typeof onSelectTestimonial === "function") {
      onSelectTestimonial(item);
    }
    setActiveTestimonial(item);
  };

  return (
    <section
      id="testimonios"
      aria-labelledby="testimonials-heading"
      className="relative py-20 lg:py-28 bg-[#FFFFFE] text-[#050E1D] overflow-hidden"
    >
      {/* Resplandor ambiental sutil en azul cielo */}
      <div
        aria-hidden="true"
        className="pointer-events-none top-16 left-1/2 -translate-x-1/2 w-[620px] h-[300px] rounded-full bg-[#7FC8E9]/15 blur-[120px] absolute"
      />

      <div className="relative max-w-[1220px] mx-auto px-5 sm:px-8">
        {/* ENCABEZADO */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 lg:mb-14"
        >
          <h2
            id="testimonials-heading"
            className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] tracking-[-0.025em] text-[#050E1D]"
          >
            Lo que dicen{" "}
            <span className="bg-gradient-to-r from-[#0393D3] to-[#EA5728] bg-clip-text text-transparent">
              nuestros clientes
            </span>
          </h2>

          <p className="mt-3.5 text-sm sm:text-base text-slate-500 leading-relaxed max-w-xl mx-auto">
            Escucha de primera mano cómo hemos ayudado a clínicas y médicos a
            escalar su práctica.
          </p>
        </motion.div>

        {/* GRID DE 3 TARJETAS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.id}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={index}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              className="group rounded-[24px] bg-[#FFFFFE] border border-slate-200/90 hover:border-[#7FC8E9] shadow-[0_14px_40px_-14px_rgba(5,14,29,0.09)] hover:shadow-[0_24px_55px_-14px_rgba(3,147,211,0.18)] flex flex-col overflow-hidden transition-all duration-300"
            >
              {/* CABECERA MEDIA CON BOTÓN PLAY */}
              <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-gradient-to-br from-[#7FC8E9]/35 via-[#0393D3]/15 to-[#050E1D]/20">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#7FC8E9]/35 via-slate-200/70 to-[#0393D3]/20 flex items-end p-4">
                    <span className="text-[11px] font-display font-semibold text-slate-600/80 bg-[#FFFFFE]/75 backdrop-blur-sm px-2.5 py-1 rounded-md">
                      {item.name}
                    </span>
                  </div>
                )}

                {/* Overlay suave al hover */}
                <div className="absolute inset-0 bg-[#050E1D]/15 group-hover:bg-[#050E1D]/25 transition-colors duration-300" />

                {/* Botón Play Central */}
                <button
                  type="button"
                  onClick={() => handleOpenVideo(item)}
                  aria-label={`Reproducir testimonio de ${item.name}`}
                  className="relative z-10 m-auto top-1/2 -translate-y-1/2 w-13 h-13 w-[52px] h-[52px] rounded-full bg-[#FFFFFE]/95 hover:bg-[#FFFFFE] text-[#0393D3] shadow-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[#7FC8E9]/50 animate-ping opacity-40 pointer-events-none"
                  />
                  <Play className="w-5 h-5 fill-[#0393D3] text-[#0393D3] ml-0.5 relative z-10" />
                </button>
              </div>

              {/* CUERPO DEL TESTIMONIO */}
              <div className="p-6 sm:p-7 flex-grow flex flex-col justify-between">
                <div>
                  {/* Estrellas */}
                  <div
                    className="flex items-center gap-1 mb-4"
                    aria-label={`${item.rating} de 5 estrellas`}
                  >
                    {Array.from({ length: item.rating || 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-[#EA5728] text-[#EA5728]"
                      />
                    ))}
                  </div>

                  {/* Cita */}
                  <blockquote className="italic text-xs sm:text-sm text-slate-600 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                {/* Autor */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-display font-bold text-sm text-[#050E1D]">
                      {item.name}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                      {item.role}
                    </p>
                  </div>

                  <Quote className="w-4 h-4 text-[#7FC8E9] shrink-0 opacity-70 group-hover:opacity-100 group-hover:text-[#0393D3] transition-all" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* MODAL LIGERO DE TESTIMONIO EN VIDEO */}
      <AnimatePresence>
        {activeTestimonial && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveTestimonial(null)}
            className="fixed inset-0 z-50 bg-[#050E1D]/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl bg-[#050E1D] text-[#FFFFFE] border border-[#7FC8E9]/30 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <div>
                  <h3 className="font-display font-bold text-base text-[#FFFFFE]">
                    {activeTestimonial.name}
                  </h3>
                  <p className="text-xs text-[#7FC8E9]">
                    {activeTestimonial.role}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTestimonial(null)}
                  aria-label="Cerrar testimonio"
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-[#FFFFFE]/80 hover:text-[#FFFFFE] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6">
                {activeTestimonial.videoUrl ? (
                  <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black">
                    <iframe
                      src={activeTestimonial.videoUrl}
                      title={`Testimonio de ${activeTestimonial.name}`}
                      className="w-full h-full"
                      allow="autoplay; encrypted-media"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="rounded-2xl bg-[#09182E] border border-[#7FC8E9]/20 p-6">
                    <div className="flex items-center gap-1 mb-3">
                      {Array.from({ length: activeTestimonial.rating || 5 }).map(
                        (_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-[#EA5728] text-[#EA5728]"
                          />
                        )
                      )}
                    </div>
                    <p className="italic text-sm sm:text-base text-[#FFFFFE]/90 leading-relaxed">
                      &ldquo;{activeTestimonial.quote}&rdquo;
                    </p>
                    <p className="mt-4 text-xs text-[#7FC8E9]">
                      *Conecta la URL de video en la propiedad{" "}
                      <code className="text-[#FFFFFE]">videoUrl</code> cuando
                      tengas el archivo o embed listo.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}