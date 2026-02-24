'use client';

import { useEffect, useRef } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);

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

    const elements = heroRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero"
    >
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Soft gradient orbs */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-coral/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple/5 rounded-full blur-3xl" />
        
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(#355C7D 1px, transparent 1px), linear-gradient(90deg, #355C7D 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 section-padding pt-24 pb-16">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 ease-out mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-navy bg-white/60 backdrop-blur-sm rounded-full border border-navy/10">
              <Sparkles size={14} className="text-gold" />
              Psicología Clínica Profesional
            </span>
          </div>

          {/* Main Title */}
          <h1 className="reveal opacity-0 translate-y-6 transition-all duration-700 ease-out delay-100 mb-6">
            <span className="block text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-semibold tracking-tight text-navy leading-[1.1]">
              Laura Olivar
            </span>
          </h1>

          {/* Subtitle */}
          <p className="reveal opacity-0 translate-y-6 transition-all duration-700 ease-out delay-200 text-xl sm:text-2xl lg:text-3xl text-gray-600 font-light mb-8">
            Psicóloga Clínica
          </p>

          {/* Description */}
          <p className="reveal opacity-0 translate-y-6 transition-all duration-700 ease-out delay-300 max-w-2xl mx-auto text-base sm:text-lg text-gray-500 leading-relaxed mb-12">
            Acompaño tu proceso de crecimiento personal y bienestar emocional 
            a través de un enfoque humanista y profesional. Tu salud mental es mi prioridad.
          </p>

          {/* CTA Buttons */}
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 ease-out delay-400 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-8 py-4 text-base font-medium text-white bg-gradient-to-r from-navy to-purple rounded-full hover:shadow-xl hover:shadow-navy/20 transition-all duration-300 hover:-translate-y-0.5"
            >
              Comenzar tu proceso
              <ArrowRight 
                size={18} 
                className="transition-transform duration-300 group-hover:translate-x-1" 
              />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium text-navy bg-white/70 backdrop-blur-sm rounded-full border border-navy/10 hover:bg-white hover:shadow-lg transition-all duration-300"
            >
              Conocer servicios
            </a>
          </div>

          {/* Stats */}
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 ease-out delay-500 mt-20 grid grid-cols-3 gap-8 max-w-xl mx-auto">
            {[
              { value: '10+', label: 'Años de experiencia' },
              { value: '500+', label: 'Pacientes atendidos' },
              { value: '98%', label: 'Satisfacción' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gradient mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-gray-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-navy/20 flex justify-center pt-2">
          <div className="w-1 h-2 bg-navy/40 rounded-full" />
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

export default Hero;
