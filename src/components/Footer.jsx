import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-[#FFFFFE] text-slate-800 border-t border-slate-200">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-8 text-center border-b border-slate-100">
        <p className="text-[11px] sm:text-xs font-display font-bold tracking-[0.22em] text-[#0393D3] uppercase">
          Hemos participado y somos reconocidos en
        </p>
      </div>

      <div className="bg-[#050E1D] text-[#FFFFFE]/70">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={logo} alt="SaludFácil" className="h-9 w-auto" />
          </div>

          <p className="text-xs text-[#FFFFFE]/60 text-center md:text-left">
            © {new Date().getFullYear()} SaludFácil Leasing Médico B2B. Todos los derechos reservados.
          </p>

          <div className="flex items-center gap-6 text-xs">
            <a href="#aviso" className="hover:text-[#7FC8E9] transition-colors">
              Aviso de Privacidad
            </a>
            <a href="#terminos" className="hover:text-[#7FC8E9] transition-colors">
              Términos y Condiciones
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}