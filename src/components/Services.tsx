import { motion } from 'motion/react';
import { Brain, HeartPulse, PersonStanding, ActivitySquare, Baby, Stethoscope } from 'lucide-react';

const services = [
  {
    title: 'Neurorehabilitación',
    description: 'Tratamiento especializado para ACV, Parkinson, Esclerosis Múltiple y otras afecciones neurológicas utilizando el Concepto Bobath y FNP.',
    icon: Brain,
  },
  {
    title: 'Fisioterapia Geriátrica',
    description: 'Atención enfocada en el adulto mayor para tratar artrosis, prevención de caídas, y recuperación de la independencia funcional.',
    icon: PersonStanding,
  },
  {
    title: 'Rehabilitación Traumatológica',
    description: 'Recuperación post-operatoria, tratamiento de fracturas, lesiones articulares, esguinces y dolor de espalda (cervicalgia, lumbalgia).',
    icon: Stethoscope,
  },
  {
    title: 'Terapia Cardiorrespiratoria',
    description: 'Reeducación respiratoria, manejo diafragmático y entrenamiento aeróbico para pacientes con compromiso respiratorio.',
    icon: HeartPulse,
  },
  {
    title: 'Manejo del Dolor',
    description: 'Tratamiento integral para síndromes dolorosos, tendinitis, y dolor crónico mediante agentes físicos y terapia manual.',
    icon: ActivitySquare,
  },
  {
    title: 'Psicomotricidad Infantil',
    description: 'Intervención en niños con trastornos del desarrollo, TEA, y alteraciones motoras para mejorar su coordinación y habilidades.',
    icon: Baby,
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-4">
            Servicios Especializados a Domicilio
          </h2>
          <p className="text-lg text-slate-600">
            Planes de tratamiento personalizados basados en una evaluación clínica exhaustiva, 
            llevando la calidad del hospital directamente a su hogar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition-all hover:shadow-md hover:border-blue-100 group"
            >
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-900 transition-colors group-hover:bg-blue-900 group-hover:text-white">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
