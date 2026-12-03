import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  BriefcaseMedical,
  Microscope,
  Hospital,
  ArrowLeft,
  ArrowRight,
  Check,
  Send,
  RotateCcw,
} from "lucide-react";

const CATEGORIES = [
  {
    id: "imagenologia",
    title: "Ultrasonidos / Imagenología",
    subtitle: "Rayos X, Resonancias, etc.",
    Icon: Activity,
  },
  {
    id: "quirofano",
    title: "Equipo de Quirófano",
    subtitle: "Mesas, lámparas, anestesia",
    Icon: BriefcaseMedical,
  },
  {
    id: "laboratorio",
    title: "Analizadores / Laboratorio",
    subtitle: "Equipo clínico",
    Icon: Microscope,
  },
  {
    id: "mobiliario",
    title: "Mobiliario Médico",
    subtitle: "Camas, consultorios completos",
    Icon: Hospital,
  },
];

const BUDGET_RANGES = [
  { id: "300-750k", label: "$300,000 – $750,000 MXN", tag: "Entrada ágil" },
  { id: "750k-1.5m", label: "$750,000 – $1,500,000 MXN", tag: "Más común" },
  { id: "1.5m-3m", label: "$1,500,000 – $3,000,000 MXN", tag: "Alta especialidad" },
  { id: "3m+", label: "+$3,000,000 MXN", tag: "Proyecto hospitalario" },
];

const PRACTICE_PROFILES = [
  {
    id: "especialista",
    title: "Médico Especialista",
    detail: "Consultorio privado / Persona Física con Actividad Empresarial",
  },
  {
    id: "clinica",
    title: "Clínica o Centro Médico",
    detail: "Persona Moral / Expansión de áreas o sucursales",
  },
  {
    id: "hospital",
    title: "Hospital / Grupo de Salud",
    detail: "Contrato maestro, renovación o proyecto integral",
  },
  {
    id: "sale-leaseback",
    title: "Sale & Lease Back",
    detail: "Recuperar liquidez de equipamiento ya adquirido",
  },
];

const stepTransition = {
  initial: { opacity: 0, x: 18 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -18 },
  transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
};

export default function ApplicationWizardSection({
  whatsappNumber = "525500000000",
  onSubmitApplication,
}) {
  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedBudget, setSelectedBudget] = useState(BUDGET_RANGES[1].id);
  const [selectedProfile, setSelectedProfile] = useState(PRACTICE_PROFILES[0].id);
  const [contact, setContact] = useState({
    name: "",
    phone: "",
    email: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSelectCategory = (category) => {
    setSelectedCategory(category.id);
    setStep(2);
  };

  const categoryObj = CATEGORIES.find((c) => c.id === selectedCategory);
  const budgetObj = BUDGET_RANGES.find((b) => b.id === selectedBudget);
  const profileObj = PRACTICE_PROFILES.find((p) => p.id === selectedProfile);

  const handleReset = () => {
    setStep(1);
    setSelectedCategory(null);
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      category: categoryObj?.title || "Por definir",
      budget: budgetObj?.label || "Por definir",
      profile: profileObj?.title || "Por definir",
      contact,
    };

    if (typeof onSubmitApplication === "function") {
      onSubmitApplication(payload);
    }

    const summaryText = `Hola, inicié mi pre-calificación en SaludFácil:
• Categoría: ${payload.category}
• Inversión estimada: ${payload.budget}
• Perfil: ${payload.profile}
• Nombre: ${contact.name || "No indicado"}
• Teléfono/Correo: ${contact.phone || "-"} / ${contact.email || "-"}
${contact.notes ? `• Detalles: ${contact.notes}` : ""}`;

    const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      summaryText
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <section
      id="cotizar"
      aria-labelledby="application-heading"
      className="relative py-20 lg:py-28 bg-[#FFFFFE] text-[#050E1D] overflow-hidden"
    >
      {/* Resplandor ambiental sutil acorde a la paleta */}
      <div
        aria-hidden="true"
        className="pointer-events-none top-20 left-1/2 -translate-x-1/2 w-[640px] h-[340px] rounded-full bg-[#7FC8E9]/15 blur-[120px] absolute"
      />

      <div className="relative max-w-[1040px] mx-auto px-5 sm:px-8">
        {/* ENCABEZADO DE SECCIÓN */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <h2
            id="application-heading"
            className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] tracking-[-0.025em] text-[#050E1D]"
          >
            Inicia tu{" "}
            <span className="bg-gradient-to-r from-[#0393D3] to-[#EA5728] bg-clip-text text-transparent">
              Solicitud
            </span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-500 leading-relaxed">
            Proceso pre-calificatorio 100% digital. Descubre tus opciones en
            minutos.
          </p>
        </motion.div>

        {/* CARD CONTENEDORA DEL WIZARD */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[28px] bg-[#FFFFFE] border border-slate-200/90 shadow-[0_22px_65px_-18px_rgba(5,14,29,0.12)] p-6 sm:p-10 lg:p-12 overflow-hidden"
        >
          {/* STEPPER DE 4 PASOS */}
          <div className="max-w-xl mx-auto mb-10">
            <div className="relative flex items-center justify-between">
              {/* Línea conectora de fondo */}
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-slate-100"
              />
              {/* Línea conectora activa */}
              <div
                aria-hidden="true"
                className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-[#0393D3] to-[#7FC8E9] transition-all duration-400"
                style={{ width: `${((step - 1) / 3) * 100}%` }}
              />

              {[1, 2, 3, 4].map((stepNumber) => {
                const isCurrent = step === stepNumber;
                const isCompleted = step > stepNumber;

                return (
                  <button
                    key={stepNumber}
                    type="button"
                    onClick={() => {
                      if (stepNumber < step || stepNumber === 1) {
                        setSubmitted(false);
                        setStep(stepNumber);
                      }
                    }}
                    aria-label={`Ir al paso ${stepNumber}`}
                    className={`relative z-10 w-10 h-10 rounded-full font-display font-bold text-xs sm:text-sm flex items-center justify-center transition-all duration-300 ${
                      isCurrent
                        ? "bg-[#0393D3] text-[#FFFFFE] ring-4 ring-[#7FC8E9]/35 scale-105 shadow-md"
                        : isCompleted
                        ? "bg-[#050E1D] text-[#7FC8E9] hover:bg-[#0393D3] hover:text-[#FFFFFE]"
                        : "bg-[#FFFFFE] text-slate-400 border border-slate-200 hover:border-[#7FC8E9]"
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="w-4 h-4 stroke-[2.5]" />
                    ) : (
                      stepNumber
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CONTENIDO DINÁMICO POR PASO */}
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step-1" {...stepTransition}>
                <div className="text-center max-w-lg mx-auto mb-8">
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#050E1D] tracking-tight">
                    ¿Qué equipo estás buscando?
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
                    Selecciona la categoría principal de tu proyecto.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 max-w-3xl mx-auto">
                  {CATEGORIES.map((cat) => {
                    const IconComponent = cat.Icon;
                    const isSelected = selectedCategory === cat.id;

                    return (
                      <motion.button
                        key={cat.id}
                        type="button"
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => handleSelectCategory(cat)}
                        className={`group text-left rounded-2xl p-5 sm:p-6 border transition-all duration-200 flex flex-col items-start ${
                          isSelected
                            ? "bg-[#7FC8E9]/10 border-[#0393D3] shadow-sm"
                            : "bg-[#FFFFFE] hover:bg-slate-50/70 border-slate-200/90 hover:border-[#7FC8E9]"
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3.5 transition-colors duration-200 ${
                            isSelected
                              ? "bg-[#0393D3] text-[#FFFFFE]"
                              : "bg-slate-100/80 text-slate-500 group-hover:bg-[#7FC8E9]/20 group-hover:text-[#0393D3]"
                          }`}
                        >
                          <IconComponent className="w-4 h-4 stroke-[2]" />
                        </div>

                        <span className="font-display font-bold text-sm sm:text-[15px] text-[#050E1D] group-hover:text-[#0393D3] transition-colors">
                          {cat.title}
                        </span>

                        <span className="mt-1 text-xs text-slate-400">
                          {cat.subtitle}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step-2" {...stepTransition}>
                <div className="text-center max-w-lg mx-auto mb-8">
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#050E1D] tracking-tight">
                    ¿Cuál es el rango de inversión estimado?
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
                    Categoría:{" "}
                    <strong className="text-[#0393D3] font-semibold">
                      {categoryObj?.title || "Equipamiento Médico"}
                    </strong>
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
                  {BUDGET_RANGES.map((range) => {
                    const active = selectedBudget === range.id;
                    return (
                      <button
                        key={range.id}
                        type="button"
                        onClick={() => setSelectedBudget(range.id)}
                        className={`text-left rounded-2xl p-5 border transition-all duration-200 flex items-center justify-between gap-3 ${
                          active
                            ? "bg-[#0393D3]/8 border-[#0393D3] shadow-sm"
                            : "bg-[#FFFFFE] hover:bg-slate-50 border-slate-200 hover:border-[#7FC8E9]"
                        }`}
                      >
                        <div>
                          <p className="font-display font-bold text-sm sm:text-base text-[#050E1D]">
                            {range.label}
                          </p>
                          <span className="inline-block mt-1.5 text-[11px] font-semibold text-[#0393D3]">
                            {range.tag}
                          </span>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                            active
                              ? "border-[#0393D3] bg-[#0393D3] text-[#FFFFFE]"
                              : "border-slate-300"
                          }`}
                        >
                          {active && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8 max-w-3xl mx-auto flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-display font-semibold text-slate-500 hover:text-[#050E1D] px-4 py-2.5 rounded-xl transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Anterior</span>
                  </button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-2 bg-[#0393D3] hover:bg-[#0282bc] text-[#FFFFFE] font-display font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-md transition-colors"
                  >
                    <span>Continuar</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step-3" {...stepTransition}>
                <div className="text-center max-w-lg mx-auto mb-8">
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#050E1D] tracking-tight">
                    ¿Qué perfil describe mejor tu operación?
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
                    Ajustaremos la estructura fiscal y el expediente a tu tipo de
                    práctica.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
                  {PRACTICE_PROFILES.map((item) => {
                    const active = selectedProfile === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedProfile(item.id)}
                        className={`text-left rounded-2xl p-5 border transition-all duration-200 ${
                          active
                            ? "bg-[#0393D3]/8 border-[#0393D3] shadow-sm"
                            : "bg-[#FFFFFE] hover:bg-slate-50 border-slate-200 hover:border-[#7FC8E9]"
                        }`}
                      >
                        <p className="font-display font-bold text-sm sm:text-base text-[#050E1D]">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                          {item.detail}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8 max-w-3xl mx-auto flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-display font-semibold text-slate-500 hover:text-[#050E1D] px-4 py-2.5 rounded-xl transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Anterior</span>
                  </button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => setStep(4)}
                    className="inline-flex items-center gap-2 bg-[#0393D3] hover:bg-[#0282bc] text-[#FFFFFE] font-display font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-md transition-colors"
                  >
                    <span>Continuar</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div key="step-4" {...stepTransition}>
                {submitted ? (
                  <div className="max-w-lg mx-auto text-center py-6">
                    <div className="w-12 h-12 rounded-full bg-[#0393D3]/15 text-[#0393D3] flex items-center justify-center mx-auto mb-4">
                      <Check className="w-6 h-6 stroke-[2.5]" />
                    </div>
                    <h3 className="font-display font-extrabold text-2xl text-[#050E1D]">
                      Pre-calificación lista
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      Preparamos el resumen de tu solicitud para{" "}
                      <strong className="text-[#050E1D]">
                        {categoryObj?.title}
                      </strong>{" "}
                      ({budgetObj?.label}). Un Account Manager te atenderá a la
                      brevedad.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 hover:border-[#0393D3] text-xs sm:text-sm font-display font-bold text-[#050E1D] transition-colors"
                    >
                      <RotateCcw className="w-4 h-4 text-[#0393D3]" />
                      <span>Realizar otra simulación</span>
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="max-w-2xl mx-auto space-y-5"
                  >
                    <div className="text-center mb-6">
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-[#050E1D] tracking-tight">
                        ¿Dónde enviamos tu propuesta?
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
                        {categoryObj?.title || "Equipo médico"} •{" "}
                        <span className="text-[#0393D3] font-semibold">
                          {budgetObj?.label}
                        </span>{" "}
                        • {profileObj?.title}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-display font-bold text-slate-700 mb-1.5">
                          Nombre completo
                        </label>
                        <input
                          type="text"
                          required
                          value={contact.name}
                          onChange={(e) =>
                            setContact({ ...contact, name: e.target.value })
                          }
                          placeholder="Ej. Dra. Valeria Mendoza"
                          className="w-full rounded-xl border border-slate-200 focus:border-[#0393D3] focus:ring-2 focus:ring-[#7FC8E9]/35 px-4 py-3 text-sm text-[#050E1D] outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-display font-bold text-slate-700 mb-1.5">
                          Teléfono o WhatsApp
                        </label>
                        <input
                          type="tel"
                          required
                          value={contact.phone}
                          onChange={(e) =>
                            setContact({ ...contact, phone: e.target.value })
                          }
                          placeholder="Ej. 55 1234 5678"
                          className="w-full rounded-xl border border-slate-200 focus:border-[#0393D3] focus:ring-2 focus:ring-[#7FC8E9]/35 px-4 py-3 text-sm text-[#050E1D] outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-display font-bold text-slate-700 mb-1.5">
                        Correo electrónico
                      </label>
                      <input
                        type="email"
                        required
                        value={contact.email}
                        onChange={(e) =>
                          setContact({ ...contact, email: e.target.value })
                        }
                        placeholder="contacto@clinica.com"
                        className="w-full rounded-xl border border-slate-200 focus:border-[#0393D3] focus:ring-2 focus:ring-[#7FC8E9]/35 px-4 py-3 text-sm text-[#050E1D] outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-display font-bold text-slate-700 mb-1.5">
                        Modelo o notas adicionales (opcional)
                      </label>
                      <textarea
                        rows={2}
                        value={contact.notes}
                        onChange={(e) =>
                          setContact({ ...contact, notes: e.target.value })
                        }
                        placeholder="Ej. Busco arrendamiento a 36 meses o asesoría sobre deducibilidad..."
                        className="w-full rounded-xl border border-slate-200 focus:border-[#0393D3] focus:ring-2 focus:ring-[#7FC8E9]/35 px-4 py-3 text-sm text-[#050E1D] outline-none transition-all resize-none"
                      />
                    </div>

                    <div className="pt-2 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-display font-semibold text-slate-500 hover:text-[#050E1D] px-4 py-2.5 rounded-xl transition-colors"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Anterior</span>
                      </button>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="inline-flex items-center gap-2 bg-[#EA5728] hover:bg-[#d64a1d] text-[#FFFFFE] font-display font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-glow-orange transition-colors"
                      >
                        <span>Enviar pre-calificación</span>
                        <Send className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}