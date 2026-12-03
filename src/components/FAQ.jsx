import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    id: "beneficio-fiscal",
    question: "¿Qué es el beneficio fiscal?",
    answer:
      "Las rentas que pagas son un gasto deducible completo en el año en que las pagas. Esto reduce desde el primer mes la base sobre la que pagas ISR y PTU, disminuyendo el monto de impuesto a pagar en la declaración.",
  },
  {
    id: "como-se-descuenta",
    question: "¿Cómo se descuenta?",
    answer:
      "Al disminuir la base gravable se reduce el monto de tus ingresos netos y, por lo tanto, descuenta el porcentaje de impuestos que se calcula sobre los mismos.",
  },
  {
    id: "terminar-sin-penalizacion",
    question: "¿Se puede terminar el arrendamiento sin penalización?",
    answer:
      "Adelantar rentas es totalmente posible; sin embargo, hay que cubrir la totalidad del contrato adquirido.",
  },
  {
    id: "costo-financiero",
    question: "¿Cuál es el costo financiero?",
    answer:
      "Se refiere al “sobreprecio” que se termina pagando por arrendar el equipo; está entre el 14% y 16% anual.",
  },
  {
    id: "que-necesito-para-comenzar",
    question: "¿Qué necesito para comenzar?",
    answer:
      "Tener definido tu equipo y proveedor, contactarnos y ha comenzado tu proceso.",
  },
  {
    id: "elegir-equipo-y-proveedor",
    question: "¿Puedo elegir el equipo y proveedor que yo quiera?",
    answer:
      "Todo el equipo médico o necesario para el mismo es viable en nuestras operaciones; podemos trabajar con cualquier proveedor siempre y cuando cuente con puntos de servicio en México.",
  },
  {
    id: "al-terminar-el-plazo",
    question: "¿Qué pasa al terminar el plazo de arrendamiento?",
    answer:
      "Una vez efectuada la opción de compra (valor residual), el equipo es suyo.",
  },
];

export default function FAQ({ items = FAQ_ITEMS, defaultOpenId = "beneficio-fiscal" }) {
  const [openId, setOpenId] = useState(defaultOpenId);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="preguntas"
      aria-labelledby="faq-heading"
      className="relative py-12 lg:py-20 bg-[#FFFFFE] text-[#050E1D] overflow-hidden"
    >
      {/* Resplandor ambiental sutil acorde a la paleta */}
      <div
        aria-hidden="true"
        className="pointer-events-none top-20 left-1/2 -translate-x-1/2 w-[620px] h-[320px] rounded-full bg-[#7FC8E9]/15 blur-[120px] absolute"
      />

      <div className="relative max-w-[920px] mx-auto px-5 sm:px-8">
        {/* ENCABEZADO */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 lg:mb-14"
        >
          <h2
            id="faq-heading"
            className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] tracking-[-0.025em] text-[#050E1D]"
          >
            Preguntas{" "}
            <span className="bg-gradient-to-r from-[#0393D3] to-[#EA5728] bg-clip-text text-transparent">
              Frecuentes
            </span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-500 leading-relaxed">
            Resolvemos tus dudas sobre el arrendamiento puro.
          </p>
        </motion.div>

        {/* LISTA DE ACORDEONES */}
        <div className="space-y-4">
          {items.map((item, index) => {
            const isOpen = openId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-[#FFFFFE] border-[#0393D3]/60 shadow-[0_14px_38px_-14px_rgba(3,147,211,0.18)]"
                    : "bg-[#FFFFFE] hover:bg-slate-50/60 border-slate-200/90 hover:border-[#7FC8E9] shadow-[0_6px_22px_-12px_rgba(5,14,29,0.06)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full px-6 py-5 sm:px-7 sm:py-5.5 flex items-center justify-between gap-4 text-left group"
                >
                  <span
                    className={`font-display font-bold text-sm sm:text-base tracking-tight transition-colors duration-200 ${
                      isOpen
                        ? "text-[#0393D3]"
                        : "text-[#050E1D] group-hover:text-[#0393D3]"
                    }`}
                  >
                    {item.question}
                  </span>

                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "bg-[#0393D3]/12 text-[#0393D3] rotate-180"
                        : "bg-slate-100/80 text-slate-400 group-hover:bg-[#7FC8E9]/20 group-hover:text-[#0393D3]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4 stroke-[2.2]" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 sm:px-7 sm:pb-6 pt-0 text-xs sm:text-[15px] text-slate-600 leading-relaxed border-t border-slate-100/80">
                        <div className="pt-4">{item.answer}</div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}