import { motion } from "framer-motion";
import { Stethoscope, Building2, CheckCircle2, ArrowRight } from "lucide-react";

const PROFILES = [
  {
    id: "especialistas",
    title: "Médicos Especialistas",
    description:
      "Ideal para equipar tu consultorio privado (ej. Ultrasonidos) sin desembolsar grandes sumas de contado ni bloquear tus líneas de crédito personales.",
    Icon: Stethoscope,
    iconBoxClass:
      "bg-[#7FC8E9]/20 border-[#0393D3]/25 text-[#0393D3] group-hover:bg-[#0393D3] group-hover:text-[#FFFFFE]",
    checkClass: "text-[#0393D3]",
    ctaText: "Cotizar equipo médico",
    ctaClass: "text-[#0393D3] hover:text-[#0277ab]",
    tag: "Consultorio privado",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Médico especialista evaluando equipo de ultrasonido en consultorio",
    accentBarClass: "from-[#0393D3] to-[#7FC8E9]",
    whatsappMessage:
      "Hola, soy médico especialista y me gustaría cotizar equipo médico con SaludFácil.",
    benefits: [
      { id: "esp-1", text: "Conserva tu liquidez para emergencias e imprevistos.", boldPrefix: null },
      { id: "esp-2", text: "Deduce de impuestos el 100% de la renta mensual.", boldPrefix: null },
      { id: "esp-3", text: "Opción a comprar el equipo al finalizar el plazo.", boldPrefix: null },
    ],
  },
  {
    id: "clinicas",
    title: "Clínicas y Hospitales",
    description:
      "Estructuración financiera para tecnología de alta especialidad (Tomógrafos, Resonancias). Maximiza el ROI operativo e institucional.",
    Icon: Building2,
    iconBoxClass:
      "bg-[#EA5728]/12 border-[#EA5728]/30 text-[#EA5728] group-hover:bg-[#EA5728] group-hover:text-[#FFFFFE]",
    checkClass: "text-[#0393D3]",
    ctaText: "Cotizar proyecto hospitalario",
    ctaClass: "text-[#0393D3] hover:text-[#EA5728]",
    accentBarClass: "from-[#0393D3] via-[#7FC8E9] to-[#EA5728]",
    tag: "Alta especialidad",
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Equipamiento de diagnóstico e infraestructura hospitalaria",
    whatsappMessage:
      "Hola, represento a una clínica u hospital y me gustaría cotizar un proyecto hospitalario con SaludFácil.",
    benefits: [
      { id: "cli-1", text: "Renovación tecnológica constante de tus áreas.", boldPrefix: null },
      {
        id: "cli-2",
        text: "para recuperar capital de equipos actuales.",
        boldPrefix: "Sale & Lease Back",
      },
      { id: "cli-3", text: "Agrupamos múltiples equipos en un solo contrato maestro.", boldPrefix: null },
    ],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: index * 0.14,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function ProfilesSection({
  whatsappNumber = "525500000000",
  onSelectProfile,
}) {
  const handleProfileAction = (e, profile) => {
    if (typeof onSelectProfile === "function") {
      e.preventDefault();
      onSelectProfile(profile);
    }
  };

  return (
    <section
      id="perfiles"
      aria-labelledby="profiles-heading"
      className="relative py-20 lg:py-28 bg-[#FFFFFE] text-[#050E1D] overflow-hidden"
    >
      {/* Resplandor ambiental sutil acorde a la paleta */}
      <div
        aria-hidden="true"
        className="pointer-events-none top-16 left-1/2 -translate-x-1/2 w-[620px] h-[320px] rounded-full bg-[#7FC8E9]/15 blur-[120px] absolute"
      />

      <div className="relative max-w-[1220px] mx-auto px-5 sm:px-8">
        {/* ENCABEZADO */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-14"
        >
          <h2
            id="profiles-heading"
            className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[44px] !leading-[1.2] tracking-[-0.025em] text-[#050E1D]"
          >
            Soluciones a la medida de{" "}
            <span className="bg-gradient-to-r from-[#0393D3] to-[#EA5728] bg-clip-text text-transparent">
              tu práctica
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-slate-500 leading-relaxed max-w-xl mx-auto">
            Estructuramos contratos adaptados a las necesidades fiscales y de
            flujo de efectivo de cada perfil.
          </p>
        </motion.div>

        {/* GRID DE 2 TARJETAS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8 items-stretch">
          {PROFILES.map((profile, index) => {
            const IconComponent = profile.Icon;
            const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              profile.whatsappMessage
            )}`;

            return (
              <motion.article
                key={profile.id}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                custom={index}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.25 }}
                className="group relative rounded-[24px] p-5 sm:p-7 lg:p-8 bg-slate-50/45 hover:bg-[#FFFFFE] border border-slate-200/90 hover:border-[#7FC8E9] shadow-[0_14px_38px_-14px_rgba(5,14,29,0.08)] hover:shadow-[0_24px_55px_-14px_rgba(3,147,211,0.18)] flex flex-col justify-between transition-all duration-300 overflow-hidden"
              >
                {/* Línea superior sutil que se ilumina en hover */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none top-0 inset-x-0 h-[3px] bg-gradient-to-r ${profile.accentBarClass} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />

                <div>
                  
                  <div className="relative h-44 sm:h-48 w-full rounded-2xl overflow-hidden mb-6 bg-slate-100 border border-slate-200/70">
                    <img
                      src={profile.image}
                      alt={profile.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050E1D]/65 via-[#050E1D]/10 to-transparent" />

                    {/* Etiqueta de perfil arriba a la derecha */}
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] font-display font-bold bg-[#FFFFFE]/90 backdrop-blur-md text-[#050E1D] border border-white/80 shadow-sm">
                      {profile.tag}
                    </span>

                    {/* Icono flotante inferior izquierdo */}
                    <div
                      className={`absolute bottom-3 left-3 w-11 h-11 rounded-xl border backdrop-blur-md flex items-center justify-center shadow-md transition-all duration-300 ${profile.iconBoxClass}`}
                    >
                      <IconComponent className="w-5 h-5 stroke-[2]" />
                    </div>
                  </div>

                  {/* Título */}
                  <h3 className="font-display font-bold text-2xl text-[#050E1D] tracking-tight">
                    {profile.title}
                  </h3>

                  {/* Descripción */}
                  <p className="mt-3.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {profile.description}
                  </p>

                  {/* Lista de Beneficios */}
                  <ul className="mt-7 space-y-3.5">
                    {profile.benefits.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 leading-snug"
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${profile.checkClass}`}
                        />
                        <span>
                          {item.boldPrefix && (
                            <strong className="font-display font-bold text-[#050E1D] mr-1">
                              {item.boldPrefix}
                            </strong>
                          )}
                          {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Enlace CTA Inferior */}
                <div className="mt-7 pt-2">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => handleProfileAction(e, profile)}
                    className={`inline-flex items-center gap-2 font-display font-bold text-sm transition-colors duration-200 ${profile.ctaClass}`}
                  >
                    <span>{profile.ctaText}</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}