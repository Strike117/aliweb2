import { Phone } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-700 text-white font-bold">
            AC
          </div>
          <span className="text-lg font-semibold tracking-tight text-slate-900">
            Lic. Alison Carreño
          </span>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
          <a href="#servicios" className="hover:text-teal-700 transition-colors">Servicios</a>
          <a href="#experiencia" className="hover:text-teal-700 transition-colors">Experiencia</a>
          <a href="#cobertura" className="hover:text-teal-700 transition-colors">Cobertura</a>
        </nav>
        <a 
          href="https://wa.me/51975166373" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full bg-teal-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-800"
        >
          <Phone className="h-4 w-4" />
          <span className="hidden sm:inline">Solicitar Cita</span>
        </a>
      </div>
    </header>
  );
}
