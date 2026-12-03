import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Building2, MessageCircle } from "lucide-react";
import logo from "../assets/logo.png";

const ADVISORS = [
  {
    id: "jorge-guzman",
    name: "Jorge Guzmán",
    displayPhone: "33 1918 0519",
    waPhone: "523319180519",
    telPhone: "+523319180519",
    email: "rguzman@saludfacil.org",
  },
  {
    id: "erika-valdez",
    name: "Erika Valdez",
    displayPhone: "33 3488 6327",
    waPhone: "523334886327",
    telPhone: "+523334886327",
    email: "evaldez@saludfacil.org",
  },
];

const QUICK_LINKS = [
  { label: "Beneficios", href: "#estrategia" },
  { label: "Soluciones por Perfil", href: "#perfiles" },
  { label: "Preguntas Frecuentes", href: "#preguntas" },
  { label: "Cotizador Digital", href: "#simulador" },
];

const ADDRESS_TEXT =
  "Av. López Mateos Nte. 95, Torre Corporativa Midtown Piso 23, Suite 125, 44648.";

export default function Footer({ onSelectAdvisor }) {
  return (
    <footer className="relative bg-[#050E1D] text-[#FFFFFE] border-t border-[#7FC8E9]/15 overflow-hidden">
      {/* Resplandor ambiental sutil en esquina superior */}
      <div
        aria-hidden="true"
        className="pointer-events-none -top-28 left-1/4 w-[540px] h-[260px] rounded-full bg-[#0393D3]/12 blur-[120px] absolute"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none -bottom-24 right-10 w-[420px] h-[220px] rounded-full bg-[#7FC8E9]/10 blur-[110px] absolute"
      />

      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 pt-14 pb-10">
        {/* GRID PRINCIPAL DE 4 COLUMNAS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12"
        >
          {/* COLUMNA 1: LOGO Y DESCRIPCIÓN (3 COLS) */}
          <div className="lg:col-span-3 flex flex-col items-start">
            <a href="#" className="inline-flex items-center gap-3 group mb-4">
              <img
                src={logo}
                alt="SaludFácil"
                className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </a>

            <p className="text-xs sm:text-[13px] text-[#FFFFFE]/65 leading-relaxed max-w-xs">
              Llevamos más de 10 años impulsando al sector salud en México a
              través de soluciones financieras y fiscales inteligentes.
            </p>
          </div>

          {/* COLUMNA 2: ENLACES RÁPIDOS (2 COLS) */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-sm text-[#FFFFFE] tracking-tight mb-4">
              Enlaces Rápidos
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-[#FFFFFE]/65">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center hover:text-[#7FC8E9] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMNA 3: CONTACTO (4 COLS) */}
          <div className="lg:col-span-4">
            <h3 className="font-display font-bold text-sm text-[#FFFFFE] tracking-tight mb-4">
              Contacto
            </h3>

            <div className="space-y-4 text-xs sm:text-[13px] text-[#FFFFFE]/75">
              {/* Teléfonos y WhatsApp Business por Asesor */}
              <div className="space-y-2.5">
                {ADVISORS.map((advisor) => {
                  const waUrl = `https://wa.me/${advisor.waPhone}?text=${encodeURIComponent(
                    `Hola ${advisor.name}, me gustaría recibir asesoría sobre arrendamiento médico con SaludFácil.`
                  )}`;

                  return (
                    <div
                      key={advisor.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FFFFFE]/[0.03] hover:bg-[#FFFFFE]/[0.06] border border-[#7FC8E9]/15 px-3 py-2 transition-colors duration-200"
                    >
                      <div className="flex items-center gap-2.5">
                        <Phone className="w-3.5 h-3.5 text-[#7FC8E9] shrink-0" />
                        <a
                          href={`tel:${advisor.telPhone}`}
                          onClick={() => onSelectAdvisor?.(advisor)}
                          className="hover:text-[#FFFFFE] transition-colors font-medium"
                        >
                          <span className="text-[#FFFFFE]/90">
                            {advisor.name}:
                          </span>{" "}
                          <span className="text-[#7FC8E9]">
                            {advisor.displayPhone}
                          </span>
                        </a>
                      </div>

                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => onSelectAdvisor?.(advisor)}
                        aria-label={`WhatsApp Business de ${advisor.name}`}
                        className="inline-flex items-center gap-1 text-[11px] font-display font-bold text-[#7FC8E9] hover:text-[#EA5728] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  );
                })}
              </div>

              {/* Correos Electrónicos */}
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#7FC8E9] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  {ADVISORS.map((advisor) => (
                    <a
                      key={`${advisor.id}-email`}
                      href={`mailto:${advisor.email}`}
                      className="hover:text-[#7FC8E9] transition-colors break-all"
                    >
                      {advisor.email}
                    </a>
                  ))}
                </div>
              </div>

              {/* Dirección */}
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#7FC8E9] shrink-0 mt-0.5" />
                <p className="text-[#FFFFFE]/70 leading-relaxed">
                  {ADDRESS_TEXT}
                </p>
              </div>
            </div>
          </div>

          {/* COLUMNA 4: CERTIFICACIONES (3 COLS) */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-sm text-[#FFFFFE] tracking-tight mb-4">
              Certificaciones
            </h3>

            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl bg-gradient-to-br from-[#071B36] to-[#042A4F] border border-[#7FC8E9]/25 hover:border-[#0393D3] p-4 flex items-center gap-3.5 shadow-lg transition-colors duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-[#0393D3]/20 border border-[#7FC8E9]/35 flex items-center justify-center text-[#7FC8E9] shrink-0">
                <Building2 className="w-5 h-5 stroke-[2]" />
              </div>

              <div>
                <p className="font-display font-bold text-xs sm:text-sm text-[#FFFFFE] leading-snug">
                  Miembros Activos
                </p>
                <p className="text-[11px] font-display font-bold tracking-[0.12em] text-[#7FC8E9] uppercase mt-0.5">
                  AMSOFAC
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* LÍNEA DIVISORIA INFERIOR */}
        <div className="h-px w-full bg-[#7FC8E9]/15" />

        {/* BARRA LEGAL INFERIOR */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] sm:text-xs text-[#FFFFFE]/50">
          <p>
            © {new Date().getFullYear()} Salud Fácil. Todos los derechos
            reservados.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="#aviso-privacidad"
              className="hover:text-[#7FC8E9] transition-colors"
            >
              Aviso de Privacidad
            </a>
            <a
              href="#terminos-condiciones"
              className="hover:text-[#7FC8E9] transition-colors"
            >
              Términos y Condiciones
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}