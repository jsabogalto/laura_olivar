'use client';

import { useEffect, useRef } from 'react';
import { 
  Brain, 
  Heart, 
  Users, 
  Sparkles, 
  ArrowRight 
} from 'lucide-react';

const Services = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -10% 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: Brain,
      title: 'Terapia Individual',
      description: 'Sesiones personalizadas para abordar ansiedad, depresión, estrés y otros desafíos emocionales en un espacio seguro y confidencial.',
      features: ['Ansiedad y estrés', 'Depresión', 'Autoestima', 'Manejo de emociones'],
      color: 'from-navy to-purple',
    },
    {
      icon: Users,
      title: 'Terapia de Pareja',
      description: 'Acompañamiento profesional para mejorar la comunicación, resolver conflictos y fortalecer los vínculos afectivos.',
      features: ['Comunicación efectiva', 'Resolución de conflictos', 'Intimidad emocional', 'Crisis de pareja'],
      color: 'from-coral to-rose',
    },
    {
      icon: Heart,
      title: 'Terapia para Adolescentes',
      description: 'Apoyo especializado para jóvenes que enfrentan desafíos emocionales, académicos o familiares durante esta etapa crucial.',
      features: ['Cambios emocionales', 'Rendimiento académico', 'Relaciones familiares', 'Identidad personal'],
      color: 'from-rose to-purple',
    },
    {
      icon: Sparkles,
      title: 'Desarrollo Personal',
      description: 'Proceso de crecimiento personal enfocado en descubrir tu potencial, establecer metas y construir una vida más significativa.',
      features: ['Autoconocimiento', 'Establecimiento de metas', 'Habilidades sociales', 'Bienestar integral'],
      color: 'from-gold to-coral',
    },
  ];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-gradient-to-b from-white to-gray-50/50 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-64 w-96 h-96 bg-coral/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-purple/5 rounded-full blur-3xl" />
      </div>

      <div className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 ease-out text-center mb-16 lg:mb-20">
            <span className="inline-block text-sm font-medium text-coral tracking-wider uppercase mb-4">
              Servicios
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-navy tracking-tight mb-6">
              ¿Cómo puedo <span className="text-gradient">ayudarte?</span>
            </h2>
            <p className="max-w-2xl mx-auto text-gray-600 text-lg">
              Ofrezco diferentes modalidades de atención psicológica, adaptadas a tus necesidades 
              y objetivos personales.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="reveal opacity-0 translate-y-6 transition-all duration-700 ease-out group"
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                <div className="relative h-full bg-white rounded-3xl p-8 lg:p-10 border border-gray-100 hover:border-transparent hover:shadow-2xl hover:shadow-navy/5 transition-all duration-500 overflow-hidden">
                  {/* Gradient background on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />
                  
                  {/* Icon */}
                  <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                    <service.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="relative text-xl lg:text-2xl font-semibold text-navy mb-4">
                    {service.title}
                  </h3>
                  
                  <p className="relative text-gray-600 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="relative space-y-2 mb-8">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-2 text-sm text-gray-500">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <a
                    href="#contact"
                    className="relative inline-flex items-center gap-2 text-sm font-medium text-navy group/link"
                  >
                    <span className="relative">
                      Solicitar información
                      <span className={`absolute -bottom-0.5 left-0 w-0 h-0.5 bg-gradient-to-r ${service.color} transition-all duration-300 group-hover/link:w-full`} />
                    </span>
                    <ArrowRight 
                      size={16} 
                      className="transition-transform duration-300 group-hover/link:translate-x-1" 
                    />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 ease-out delay-500 mt-16 text-center">
            <p className="text-gray-500 mb-6">
              ¿No estás seguro de qué servicio necesitas?
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium text-navy bg-white rounded-full border border-navy/10 hover:shadow-lg hover:border-navy/20 transition-all duration-300"
            >
              Agenda una consulta gratuita
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
};

export default Services;
