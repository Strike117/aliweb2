import { Award, Briefcase, GraduationCap } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experiencia" className="py-20 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-6">
                Experiencia y Formación Clínica
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Mi compromiso es brindar una atención basada en la evidencia científica, 
                con formación continua en las mejores instituciones de salud.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white shadow-sm text-teal-700">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900">Tecnología Médica</h4>
                    <p className="text-slate-600">Especialidad en Terapia Física y Rehabilitación</p>
                    <p className="text-sm text-slate-500">Universidad Privada San Juan Bautista</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white shadow-sm text-teal-700">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900">Certificaciones Destacadas</h4>
                    <ul className="mt-2 space-y-1 text-sm text-slate-600">
                      <li>• Integración Sensorial y Control Postural en Neurología</li>
                      <li>• Bioseguridad y Prevención</li>
                      <li>• X Congreso Internacional de Tecnología Médica</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white p-8 shadow-sm border border-slate-100">
              <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-100">
                <Briefcase className="h-6 w-6 text-teal-700" />
                <h3 className="text-2xl font-semibold text-slate-900">Trayectoria Profesional</h3>
              </div>

              <div className="space-y-8">
                <div className="relative pl-8 before:absolute before:left-0 before:top-2 before:h-full before:w-px before:bg-slate-200 last:before:hidden">
                  <div className="absolute left-[-4px] top-2 h-2 w-2 rounded-full bg-teal-600 ring-4 ring-white"></div>
                  <h4 className="text-lg font-semibold text-slate-900">Hospital de Rehabilitación del Callao</h4>
                  <p className="text-sm font-medium text-teal-700 mb-3">Internado Clínico</p>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    Rotaciones especializadas en áreas críticas de rehabilitación, manejando pacientes de alta complejidad:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
                      <span className="font-semibold block mb-1">Neurorehabilitación</span>
                      Aplicación de Concepto Bobath y FNP en ACV y Parkinson.
                    </div>
                    <div className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
                      <span className="font-semibold block mb-1">Cardiorrespiratorio</span>
                      Reeducación respiratoria en pacientes hospitalizados.
                    </div>
                    <div className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
                      <span className="font-semibold block mb-1">Adulto Mayor</span>
                      Tratamiento de artrosis, evaluación de equilibrio y dolor.
                    </div>
                    <div className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
                      <span className="font-semibold block mb-1">Traumatología</span>
                      Recuperación de fracturas y lesiones articulares.
                    </div>
                  </div>
                </div>

                <div className="relative pl-8 before:absolute before:left-0 before:top-2 before:h-full before:w-px before:bg-slate-200 last:before:hidden">
                  <div className="absolute left-[-4px] top-2 h-2 w-2 rounded-full bg-slate-300 ring-4 ring-white"></div>
                  <h4 className="text-lg font-semibold text-slate-900">Centros de Bienestar y Terapia</h4>
                  <p className="text-sm font-medium text-slate-500 mb-3">Miramar Spa, Revive Massage, Ansuya Spa</p>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Amplia experiencia en terapia manual, liberación miofascial, manejo del dolor muscular y atención personalizada al paciente, enfocada en la recuperación funcional y el bienestar integral.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
