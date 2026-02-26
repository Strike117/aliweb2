import { MapPin, Clock, CalendarCheck } from 'lucide-react';

export default function Coverage() {
  return (
    <section id="cobertura" className="py-20 bg-teal-900 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
              Atención Fisioterapéutica en su Hogar
            </h2>
            <p className="text-teal-100 text-lg mb-8 leading-relaxed">
              Evite desplazamientos dolorosos o incómodos. Llevo los equipos necesarios 
              (magnetoterapia, ultrasonido, electroterapia) directamente a su domicilio 
              para garantizar una sesión completa y efectiva.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="rounded-full bg-teal-800 p-3">
                  <MapPin className="h-6 w-6 text-teal-300" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-1">Zona de Cobertura</h4>
                  <p className="text-teal-100">
                    Magdalena del Mar, San Miguel, Pueblo Libre, Jesús María, San Isidro, Miraflores y distritos aledaños (Lima y Callao).
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="rounded-full bg-teal-800 p-3">
                  <Clock className="h-6 w-6 text-teal-300" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-1">Horarios Flexibles</h4>
                  <p className="text-teal-100">
                    Adaptados a su disponibilidad y rutina diaria para asegurar la adherencia al tratamiento.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-8 text-slate-900 shadow-xl lg:ml-8">
            <h3 className="text-2xl font-bold mb-2">¿Necesita una evaluación?</h3>
            <p className="text-slate-600 mb-6">
              Contácteme hoy mismo para discutir su caso y programar la primera visita de evaluación.
            </p>
            
            <a 
              href="https://wa.me/51975166373"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-4 text-lg font-semibold text-white transition-all hover:bg-teal-800 shadow-md hover:shadow-lg"
            >
              <CalendarCheck className="h-5 w-5" />
              Agendar por WhatsApp
            </a>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-slate-500">O llame directamente al:</p>
              <a href="tel:+51975166373" className="text-xl font-bold text-teal-700 hover:underline">
                975 166 373
              </a>
              <p className="text-sm text-slate-500 mt-2">alison.carreno23.95@gmail.com</p>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
