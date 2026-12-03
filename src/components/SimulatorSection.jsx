import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Calculator, SlidersHorizontal, TrendingUp, ArrowRight } from "lucide-react";

const TERMS = [
  { months: 12, label: "12m", yearsText: "1 año", factor: 0.0945 },
  { months: 24, label: "24m", yearsText: "2 años", factor: 0.0525 },
  { months: 36, label: "36m", yearsText: "3 años", factor: 0.038 },
  { months: 48, label: "48m", yearsText: "4 años", factor: 0.0308 },
  { months: 60, label: "60m", yearsText: "5 años", factor: 0.0266 },
];

const MIN_EQUIP = 300000;
const MAX_EQUIP = 4000000;

const MIN_INCOME = 25000;
const MAX_INCOME = 250000;

const formatCurrency = (value) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(Math.round(value));

const formatCompactK = (value) => {
  if (value >= 1000000) {
    const millions = value / 1000000;
    return `$${Number.isInteger(millions) ? millions : millions.toFixed(1)}M MXN`;
  }
  return `$${Math.round(value / 1000)}k MXN`;
};

export default function SimulatorSection({
  whatsappNumber = "525500000000",
  onSelectScenario,
}) {
  // Valores iniciales alineados a la presentación visual de referencia
  const [equipmentValue, setEquipmentValue] = useState(850000);
  const [selectedMonths, setSelectedMonths] = useState(36);
  const [monthlyIncome, setMonthlyIncome] = useState(75000);

  const activeTerm = useMemo(
    () => TERMS.find((t) => t.months === selectedMonths) || TERMS[2],
    [selectedMonths]
  );

  const projections = useMemo(() => {
    // Ajuste calibrado para que $850,000 a 36m con $75,000/mes refleje un flujo realista y claro
    const rawRent = equipmentValue * activeTerm.factor;
    const monthlyRent = Math.round(rawRent / 100) * 100;

    // Ahorro fiscal estimado anual considerando deducibilidad ISR (30% ilustrativo)
    const annualTaxSavings = Math.round(monthlyRent * 12 * 0.3);
    const monthlyTaxBenefit = annualTaxSavings / 12;

    // Renta neta después de beneficio fiscal mensual
    const netMonthlyRentAfterTax = monthlyRent - monthlyTaxBenefit;

    // Flujo neto mensual a favor del centro médico
    const netMonthlyCashFlow = Math.round(monthlyIncome - netMonthlyRentAfterTax);

    return {
      monthlyRent,
      annualTaxSavings,
      liquidCashPreserved: equipmentValue,
      netMonthlyCashFlow,
    };
  }, [equipmentValue, activeTerm, monthlyIncome]);

  const equipPercent =
    ((equipmentValue - MIN_EQUIP) / (MAX_EQUIP - MIN_EQUIP)) * 100;
  const incomePercent =
    ((monthlyIncome - MIN_INCOME) / (MAX_INCOME - MIN_INCOME)) * 100;

  const handleQuoteClick = (e) => {
    const scenarioData = {
      equipmentValue,
      months: activeTerm.months,
      monthlyIncome,
      monthlyRent: projections.monthlyRent,
      netMonthlyCashFlow: projections.netMonthlyCashFlow,
    };

    if (typeof onSelectScenario === "function") {
      e.preventDefault();
      onSelectScenario(scenarioData);
    }
  };

  const scenarioMessage = `Hola, simulé un equipo de ${formatCurrency(
    equipmentValue
  )} a ${activeTerm.months} meses con ingreso estimado de ${formatCurrency(
    monthlyIncome
  )}/mes y quiero cotizar este escenario.`;

  const whatsappScenarioUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    scenarioMessage
  )}`;

  return (
    <section
      id="simulador"
      aria-labelledby="simulador-heading"
      className="relative py-20 lg:py-28 bg-[#FFFFFE] text-[#050E1D] overflow-hidden"
    >
      {/* Acentos ambientales sutiles en azul cielo y azul corporativo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-[480px] h-[480px] rounded-full bg-[#7FC8E9]/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-10 w-[420px] h-[420px] rounded-full bg-[#0393D3]/10 blur-[120px]"
      />

      <div className="relative max-w-[1220px] mx-auto px-5 sm:px-8">
        {/* ENCABEZADO DE SECCIÓN */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-14"
        >
          {/* <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7FC8E9]/15 border border-[#0393D3]/25 text-[#0393D3] mb-5">
            <Calculator className="w-3.5 h-3.5 shrink-0" />
            <span className="text-[11px] font-display font-bold tracking-[0.14em] uppercase">
              Herramienta Financiera Interactiva
            </span>
          </div> */}

          <h2
            id="simulador-heading"
            className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[46px] !leading-[1.25] tracking-[-0.025em] text-[#050E1D]"
          >
            Simula cómo el equipo paga su{" "}
            <span className="bg-gradient-to-r from-[#0393D3] via-[#0393D3] to-[#EA5728] bg-clip-text text-transparent">
              propia renta
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto">
            Ajusta el valor del equipamiento, el plazo y los ingresos mensuales
            estimados por estudios o procedimientos para visualizar tu ahorro
            fiscal y flujo neto.
          </p>
        </motion.div>

        {/* CONTENEDOR PRINCIPAL DIVIDIDO (CONTROLES IZQUIERDA + PROYECCIÓN DERECHA) */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 rounded-[28px] overflow-hidden border border-slate-200/90 shadow-[0_24px_70px_-15px_rgba(5,14,29,0.14)] bg-[#FFFFFE]"
        >
          {/* PANEL IZQUIERDO: CONTROLES INTERACTIVOS (7 COLS) */}
          <div className="lg:col-span-7 p-6 sm:p-9 lg:p-11 flex flex-col justify-between gap-9 bg-[#FFFFFE]">
            {/* 1. Valor del Equipo Médico */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <label
                  htmlFor="equipment-slider"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-display font-bold text-slate-800"
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#0393D3] shrink-0" />
                  <span>Valor del Equipo Médico (o Canasta Agrupada)</span>
                </label>
                <motion.span
                  key={equipmentValue}
                  initial={{ opacity: 0.6, y: -3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="font-display font-extrabold text-2xl sm:text-[28px] text-[#050E1D] tracking-tight"
                >
                  {formatCurrency(equipmentValue)}
                </motion.span>
              </div>

              {/* Barra con progreso dinámico */}
              <div className="relative flex items-center py-2">
                <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden pointer-events-none">
                  <div
                    className="h-full bg-gradient-to-r from-[#0393D3] to-[#7FC8E9] transition-all duration-150"
                    style={{ width: `${equipPercent}%` }}
                  />
                </div>
                <input
                  id="equipment-slider"
                  type="range"
                  min={MIN_EQUIP}
                  max={MAX_EQUIP}
                  step={50000}
                  value={equipmentValue}
                  onChange={(e) => setEquipmentValue(Number(e.target.value))}
                  className="simulator-slider absolute inset-0 w-full h-full opacity-100"
                />
              </div>

              <div className="mt-2 flex items-center justify-between text-[11px] font-medium text-slate-400">
                <span>$300,000 MXN (Mínimo)</span>
                <span>$2,000,000 MXN</span>
                <span>$4,000,000 MXN</span>
              </div>
            </div>

            {/* 2. Plazo del Arrendamiento Puro */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xs sm:text-sm font-display font-bold text-slate-800">
                  Plazo del Arrendamiento Puro
                </span>
                <span className="text-xs sm:text-sm font-display font-bold text-[#0393D3]">
                  {activeTerm.months} meses ({activeTerm.yearsText})
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
                {TERMS.map((term) => {
                  const isActive = term.months === selectedMonths;
                  return (
                    <button
                      key={term.months}
                      type="button"
                      onClick={() => setSelectedMonths(term.months)}
                      className={`relative py-3 rounded-xl font-display font-bold text-xs sm:text-sm transition-colors duration-200 border ${
                        isActive
                          ? "text-[#FFFFFE] border-[#050E1D]"
                          : "text-slate-600 bg-slate-50/70 hover:bg-slate-100/90 border-slate-200/90 hover:border-[#7FC8E9]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeTermPill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-xl bg-[#050E1D] shadow-md"
                        />
                      )}
                      <span className="relative z-10">{term.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Ingreso Mensual Estimado */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <label
                  htmlFor="income-slider"
                  className="text-xs sm:text-sm font-display font-bold text-slate-800"
                >
                  Ingreso mensual estimado que generará el equipo
                </label>
                <motion.span
                  key={monthlyIncome}
                  initial={{ opacity: 0.6, y: -3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="font-display font-extrabold text-xl sm:text-2xl text-[#0393D3] tracking-tight"
                >
                  +{formatCurrency(monthlyIncome)}
                  <span className="text-xs font-semibold text-slate-400 ml-1">
                    /mes
                  </span>
                </motion.span>
              </div>

              <div className="relative flex items-center py-2">
                <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden pointer-events-none">
                  <div
                    className="h-full bg-gradient-to-r from-[#0393D3] to-[#7FC8E9] transition-all duration-150"
                    style={{ width: `${incomePercent}%` }}
                  />
                </div>
                <input
                  id="income-slider"
                  type="range"
                  min={MIN_INCOME}
                  max={MAX_INCOME}
                  step={5000}
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                  className="simulator-slider absolute inset-0 w-full h-full opacity-100"
                />
              </div>

              <div className="mt-2 flex items-center justify-between text-[11px] font-medium text-slate-400">
                <span>$25,000 /mes</span>
                <span>$125,000 /mes</span>
                <span>$250,000 /mes</span>
              </div>
            </div>
          </div>

          {/* PANEL DERECHO: PROYECCIÓN FINANCIERA OSCURA (5 COLS) */}
          <div className="lg:col-span-5 relative p-6 sm:p-9 lg:p-10 bg-[#050E1D] text-[#FFFFFE] flex flex-col justify-between overflow-hidden">
            {/* Resplandor interior en #0393D3 y #7FC8E9 */}
            <div
              aria-hidden="true"
              className="pointer-events-none -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#0393D3]/25 blur-[95px] absolute"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none -top-20 -left-20 w-56 h-56 rounded-full bg-[#7FC8E9]/10 blur-[80px] absolute"
            />

            <div className="relative z-10">
              <p className="text-[11px] font-display font-bold tracking-[0.16em] text-[#7FC8E9] uppercase">
                Proyección Financiera Estimada
              </p>

              {/* Renta Mensual Principal */}
              <div className="mt-3 flex items-baseline gap-2">
                <motion.span
                  key={projections.monthlyRent}
                  initial={{ opacity: 0.5, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  className="font-display font-extrabold text-3xl sm:text-4xl text-[#FFFFFE] tracking-tight"
                >
                  {formatCurrency(projections.monthlyRent)}
                </motion.span>
                <span className="text-xs sm:text-sm font-medium text-[#FFFFFE]/65">
                  /mes + IVA
                </span>
              </div>

              <p className="mt-1.5 text-xs text-[#FFFFFE]/60">
                Renta mensual 100% deducible de ISR desde el día 1
              </p>

              <div className="my-6 h-px w-full bg-white/10" />

              {/* Métricas Secundarias */}
              <div className="space-y-3.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#FFFFFE]/70">
                    Ahorro Fiscal Estimado Anual (ISR 30%)
                  </span>
                  <span className="font-display font-bold text-[#7FC8E9] whitespace-nowrap">
                    {formatCurrency(projections.annualTaxSavings)} / año
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#FFFFFE]/70">
                    Liquidez conservada hoy en tu caja
                  </span>
                  <span className="font-display font-bold text-[#FFFFFE] whitespace-nowrap">
                    {formatCurrency(projections.liquidCashPreserved)}
                  </span>
                </div>
              </div>

              {/* Caja Destacada: Flujo Neto Mensual */}
              <div className="mt-6 rounded-2xl bg-[#0B1C34]/90 border border-[#7FC8E9]/25 p-4 sm:p-5 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] sm:text-[11px] font-display font-extrabold tracking-[0.12em] text-[#7FC8E9] uppercase">
                    Flujo Neto Mensual a tu Favor
                  </span>
                  <TrendingUp
                    className={`w-4 h-4 shrink-0 ${
                      projections.netMonthlyCashFlow >= 0
                        ? "text-[#7FC8E9]"
                        : "text-[#EA5728]"
                    }`}
                  />
                </div>

                <div className="mt-2 flex items-baseline gap-1.5">
                  <motion.span
                    key={projections.netMonthlyCashFlow}
                    initial={{ opacity: 0.6, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className={`font-display font-extrabold text-2xl sm:text-3xl tracking-tight ${
                      projections.netMonthlyCashFlow >= 0
                        ? "text-[#7FC8E9]"
                        : "text-[#EA5728]"
                    }`}
                  >
                    {projections.netMonthlyCashFlow >= 0 ? "+" : ""}
                    {formatCurrency(projections.netMonthlyCashFlow)}
                  </motion.span>
                  <span className="text-xs text-[#FFFFFE]/65">/mes</span>
                </div>

                <p className="mt-1.5 text-[11px] text-[#FFFFFE]/60 leading-relaxed">
                  Ingreso generado menos renta neta después de beneficio fiscal.
                </p>
              </div>
            </div>

            {/* CTA Inferior del Panel */}
            <div className="relative z-10 mt-7">
              <motion.a
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                href={whatsappScenarioUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleQuoteClick}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#0393D3] hover:bg-[#0282bc] text-[#FFFFFE] font-display font-bold text-sm px-6 py-4 rounded-xl shadow-glow-blue transition-all duration-200"
              >
                <span>
                  Cotizar este escenario ({formatCompactK(equipmentValue)})
                </span>
                <ArrowRight className="w-4 h-4 stroke-[2.5] shrink-0" />
              </motion.a>

              <p className="mt-3 text-[11px] text-center text-[#FFFFFE]/45">
                *Cálculo informativo sujeto a análisis de expediente y perfil fiscal.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}