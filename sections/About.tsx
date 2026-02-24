'use client';

import { useEffect, useRef } from 'react';
import { Award, BookOpen, Heart, Users } from 'lucide-react';

const About = () => {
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

  const credentials = [
    {
      icon: Award,
      title: 'Licenciada en Psicología',
      description: 'Universidad Nacional de Colombia',
    },
    {
      icon: BookOpen,
      title: 'Especialización Clínica',
      description: 'Terapia Cognitivo-Conductual',
    },
    {
      icon: Heart,
      title: 'Enfoque Humanista',
      description: 'Atención integral y empática',
    },
    {
      icon: Users,
      title: 'Experiencia Diversa',
      description: 'Adultos, adolescentes y parejas',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-purple/5 to-transparent pointer-events-none" />

      <div className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 ease-out text-center mb-16 lg:mb-20">
            <span className="inline-block text-sm font-medium text-coral tracking-wider uppercase mb-4">
              Sobre mí
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-navy tracking-tight mb-6">
              Tu bienestar emocional,<br />
              <span className="text-gradient">mi compromiso</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image Side */}
            <div className="reveal opacity-0 translate-y-6 transition-all duration-700 ease-out delay-100 relative">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-purple/10 to-coral/10">
                {/* Placeholder for psychologist image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-navy to-purple flex items-center justify-center">
                      <span className="text-4xl font-semibold text-white">LO</span>
                    </div>
                    <p className="text-gray-400 text-sm">Foto profesional</p>
                  </div>
                </div>
                
                {/* Decorative frame */}
                <div className="absolute inset-4 border border-navy/10 rounded-2xl pointer-events-none" />
              </div>
              
              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl shadow-navy/10 p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-coral flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-semibold text-navy">10+</p>
                    <p className="text-sm text-gray-500">Años de experiencia</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div className="reveal opacity-0 translate-y-6 transition-all duration-700 ease-out delay-200">
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 leading-relaxed mb-6">
                  Soy <strong className="text-navy">Laura Olivar</strong>, psicóloga clínica con más de una década de experiencia 
                  acompañando a personas en su camino hacia el bienestar emocional. Mi práctica se fundamenta 
                  en el respeto, la empatía y la evidencia científica.
                </p>
                
                <p className="text-gray-600 leading-relaxed mb-6">
                  Creo firmemente que cada persona tiene la capacidad de crecer y superar sus dificultades. 
                  Mi rol es proporcionar un espacio seguro y profesional donde puedas explorar tus pensamientos, 
                  emociones y comportamientos para lograr una vida más plena y satisfactoria.
                </p>

                <p className="text-gray-600 leading-relaxed mb-8">
                  Me especializo en el tratamiento de ansiedad, depresión, manejo del estrés, 
                  problemas de relación y desarrollo personal. Cada proceso terapéutico es único 
                  y se adapta a tus necesidades específicas.
                </p>
              </div>

              {/* Credentials Grid */}
              <div className="grid sm:grid-cols-2 gap-4 mt-8">
                {credentials.map((item, index) => (
                  <div
                    key={index}
                    className="group flex items-start gap-4 p-4 rounded-xl bg-gray-50/80 hover:bg-white hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-navy/10 to-purple/10 flex items-center justify-center group-hover:from-navy group-hover:to-purple transition-all duration-300">
                      <item.icon className="w-5 h-5 text-navy group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-navy mb-1">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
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

export default About;
