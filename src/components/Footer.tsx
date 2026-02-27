export default function Footer() {
  return (
    <footer className="bg-slate-950 py-12 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-slate-800 pb-8 mb-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-900 text-white font-bold">
              AC
            </div>
            <span className="text-lg font-semibold text-white">
              Lic. Alison Carreño
            </span>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#servicios" className="hover:text-white transition-colors">Servicios</a>
            <a href="#experiencia" className="hover:text-white transition-colors">Experiencia</a>
            <a href="#cobertura" className="hover:text-white transition-colors">Cobertura</a>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>© {new Date().getFullYear()} Lic. Alison Carreño. Todos los derechos reservados.</p>
          <p>Tecnólogo Médico en Terapia Física y Rehabilitación</p>
        </div>
      </div>
    </footer>
  );
}
