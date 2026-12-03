import { motion } from "framer-motion";
import { TrendingUp, Banknote, Handshake, CheckCircle2 } from "lucide-react";

const cardReveal = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function StrategySection() {
  return (
    <section
      id="estrategia"
      aria-labelledby="strategy-heading"
      className="relative py-20 lg:py-28 bg-[#FFFFFE] text-[#050E1D] overflow-hidden"
    >
      {/* Resplandor ambiental sutil en el fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none top-12 left-1/4 w-[520px] h-[360px] rounded-full bg-[#7FC8E9]/15 blur-[120px] absolute"
      />

      <div className="relative max-w-[1220px] mx-auto px-5 sm:px-8">
        {/* ENCABEZADO DE SECCIÓN */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-14"
        >
          <h2
            id="strategy-heading"
            className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[44px] !leading-[1.2] tracking-[-0.025em] text-[#050E1D]"
          >
            Una estrategia financiera{" "}
            <span className="bg-gradient-to-r from-[#0393D3] to-[#EA5728] bg-clip-text text-transparent">
              a tu favor
            </span>
          </h2>

          <p className="mt-5 text-sm sm:text-base text-slate-500 leading-relaxed max-w-lg mx-auto">
            Maximizamos tu crecimiento operativo eliminando las barreras del
            financiamiento tradicional.
          </p>
        </motion.div>

        {/* GRID BENTO PRINCIPAL */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* COLUMNA IZQUIERDA: 2 TARJETAS APILADAS (7 COLS) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* Tarjeta 1: Protege tu Liquidez */}
            <motion.article
              variants={cardReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              custom={0.08}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="group relative rounded-[24px] p-7 sm:p-9 bg-gradient-to-br from-[#071833] via-[#042c54] to-[#0393D3] text-[#FFFFFE] shadow-[0_18px_45px_-12px_rgba(3,147,211,0.35)] overflow-hidden"
            >
              {/* Efecto de luz decorativo al hover */}
              

              <div className="relative z-10">
                <div className="w-11 h-11 rounded-xl bg-[#FFFFFE]/15 border border-[#7FC8E9]/30 backdrop-blur-sm flex items-center justify-center text-[#7FC8E9] mb-6 transition-transform duration-300 group-hover:scale-105">
                  <TrendingUp className="w-5 h-5 stroke-[2.2]" />
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-[#FFFFFE]">
                  Protege tu Liquidez
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] text-[#FFFFFE]/85 leading-relaxed max-w-xl">
                  El equipo se paga solo. Fija una renta mensual pensada para
                  ser cubierta íntegramente por los nuevos ingresos que generará
                  tu equipo, sin descapitalizarte.
                </p>
              </div>
            </motion.article>

            {/* Tarjeta 2: 100% Deducible de Impuestos */}
            <motion.article
              variants={cardReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              custom={0.18}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="group relative rounded-[24px] p-7 sm:p-9 bg-gradient-to-br from-[#0278ad] via-[#0393D3] to-[#28a8e0] text-[#FFFFFE] shadow-[0_18px_45px_-12px_rgba(3,147,211,0.32)] overflow-hidden"
            >
              {/* Marca de agua geométrica inferior derecha (similar al billete/factura de la captura) */}
              

              <div className="relative z-10">
                <div className="w-11 h-11 rounded-xl bg-[#FFFFFE]/15 border border-[#FFFFFE]/25 backdrop-blur-sm flex items-center justify-center text-[#FFFFFE] mb-6 transition-transform duration-300 group-hover:scale-105">
                  <Banknote className="w-5 h-5 stroke-[2.1]" />
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-[#FFFFFE]">
                  100% Deducible de Impuestos
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] text-[#FFFFFE]/90 leading-relaxed max-w-lg">
                  La oportunidad perfecta para ver tus impuestos trabajando para
                  ti. Recibe factura por concepto de renta desde tu pago
                  inicial.
                </p>
              </div>
            </motion.article>
          </div>

          {/* COLUMNA DERECHA: TARJETA CLARA "BUSCAMOS EL CÓMO SÍ" (5 COLS) */}
          <motion.article
            variants={cardReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            custom={0.26}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="group lg:col-span-4 relative rounded-[24px] p-7 sm:p-9 bg-[#FFFFFE] border border-slate-200/90 hover:border-[#7FC8E9]/70 shadow-[0_16px_42px_-14px_rgba(5,14,29,0.09)] flex flex-col justify-between transition-colors duration-300 overflow-hidden"
          >
            {/* Detalle superior sutil con acento naranja #EA5728 */}
            <div
              aria-hidden="true"
              className="pointer-events-none top-0 inset-x-0 h-1 bg-gradient-to-r from-[#0393D3] via-[#7FC8E9] to-[#EA5728] opacity-80"
            />

            <div>
              <div className="w-11 h-11 rounded-xl bg-[#7FC8E9]/15 border border-[#0393D3]/20 flex items-center justify-center text-[#0393D3] mb-7 transition-transform duration-300 group-hover:scale-105">
                <Handshake className="w-5 h-5 stroke-[2.1]" />
              </div>

              <h3 className="font-display font-extrabold text-2xl sm:text-[26px] leading-[1.18] tracking-tight text-[#050E1D]">
                Buscamos el{" "}
                <span className="text-[#EA5728]">&ldquo;Cómo Sí&rdquo;</span>
              </h3>

              <p className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Olvídate de los procesos burocráticos bancarios. Asignamos un{" "}
                <strong className="font-semibold text-[#050E1D]">
                  Account Manager
                </strong>{" "}
                al instante para armar tu expediente.
              </p>
            </div>

            {/* Lista de beneficios inferiores */}
            <ul className="mt-8 pt-6 border-t border-slate-100 space-y-3.5 text-xs sm:text-sm font-medium text-slate-700">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#0393D3] shrink-0" />
                <span>Respuesta en 10 a 15 días.</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#EA5728] shrink-0" />
                <span>Alternativas, no solo rechazos.</span>
              </li>
            </ul>
          </motion.article>
        </div>
      </div>
    </section>
  );
}