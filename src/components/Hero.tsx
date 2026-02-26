import { motion } from 'motion/react';
import { ArrowRight, Activity, Heart, ShieldCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-50 pt-16 md:pt-24 lg:pt-32 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1 text-sm font-medium text-teal-800 mb-6">
              <span className="flex h-2 w-2 rounded-full bg-teal-600"></span>
              Atención a domicilio en Lima y Callao
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl mb-6">
              Recupere su movilidad <span className="text-teal-700">sin salir de casa</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Atención fisioterapéutica personalizada y profesional en la comodidad de su hogar. 
              Especialista en neurorehabilitación, geriatría y recuperación post-operatoria.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://wa.me/51975166373"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-700 px-8 py-3.5 text-base font-medium text-white shadow-sm transition-all hover:bg-teal-800 hover:shadow-md"
              >
                Agendar Visita
                <ArrowRight className="h-5 w-5" />
              </a>
              <a 
                href="#servicios"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-base font-medium text-slate-700 shadow-sm ring-1 ring-inset ring-slate-200 transition-all hover:bg-slate-50"
              >
                Conocer Servicios
              </a>
            </div>
            
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-8">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-teal-700 font-semibold">
                  <ShieldCheck className="h-5 w-5" />
                  <span>Profesional</span>
                </div>
                <span className="text-sm text-slate-500">Tecnólogo Médico Colegiado</span>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-teal-700 font-semibold">
                  <Heart className="h-5 w-5" />
                  <span>Empatía</span>
                </div>
                <span className="text-sm text-slate-500">Trato humano y cálido</span>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-teal-700 font-semibold">
                  <Activity className="h-5 w-5" />
                  <span>Resultados</span>
                </div>
                <span className="text-sm text-slate-500">Enfoque funcional</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-auto"
          >
            <div className="aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl bg-slate-200 shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Fisioterapia a domicilio" 
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 rounded-xl bg-white/90 backdrop-blur-sm p-4 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                    <Activity className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Lic. Alison Carreño</p>
                    <p className="text-sm text-slate-600">Especialista en Rehabilitación</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-teal-50/50 blur-2xl"></div>
            <div className="absolute -left-6 -bottom-6 h-32 w-32 rounded-full bg-blue-50/50 blur-2xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
