'use client';

import { useEffect, useRef, useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const Testimonials = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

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

  const testimonials = [
    {
      name: 'María G.',
      role: 'Paciente de Terapia Individual',
      content: 'Laura me ha ayudado enormemente a manejar mi ansiedad. Su enfoque empático y profesional me hizo sentir comprendida desde la primera sesión. Hoy puedo decir que tengo herramientas para enfrentar mis desafíos.',
      rating: 5,
    },
    {
      name: 'Carlos y Ana',
      role: 'Terapia de Pareja',
      content: 'Nuestra relación estaba en crisis. Gracias a la guía de Laura, aprendimos a comunicarnos mejor y a entendernos. Han sido meses de trabajo, pero valió completamente la pena.',
      rating: 5,
    },
    {
      name: 'Laura M.',
      role: 'Madre de paciente adolescente',
      content: 'Mi hija estaba pasando por un momento muy difícil. Laura supo conectar con ella de una manera especial. Verla sonreír de nuevo no tiene precio. Eternamente agradecida.',
      rating: 5,
    },
    {
      name: 'Andrés P.',
      role: 'Desarrollo Personal',
      content: 'El proceso con Laura me permitió conocerme mejor y entender qué realmente quería en mi vida. Su apoyo fue fundamental para tomar decisiones importantes con claridad.',
      rating: 5,
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-gradient-to-b from-gray-50/50 to-white overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-radial from-purple/5 to-transparent rounded-full" />
      </div>

      <div className="section-padding relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 ease-out text-center mb-16">
            <span className="inline-block text-sm font-medium text-coral tracking-wider uppercase mb-4">
              Testimonios
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-navy tracking-tight mb-6">
              Lo que dicen mis <span className="text-gradient">pacientes</span>
            </h2>
            <p className="max-w-2xl mx-auto text-gray-600 text-lg">
              Cada testimonio representa una historia de crecimiento y transformación.
            </p>
          </div>

          {/* Testimonials Carousel */}
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 ease-out delay-200 relative">
            {/* Main Card */}
            <div className="relative bg-white rounded-3xl shadow-xl shadow-navy/5 p-8 lg:p-12 border border-gray-100">
              {/* Quote Icon */}
              <div className="absolute -top-6 left-8 lg:left-12">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-coral to-rose flex items-center justify-center shadow-lg">
                  <Quote className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="pt-4">
                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-xl lg:text-2xl text-gray-700 leading-relaxed mb-8 font-light">
                  &ldquo;{testimonials[currentIndex].content}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-navy text-lg">
                      {testimonials[currentIndex].name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {testimonials[currentIndex].role}
                    </p>
                  </div>

                  {/* Navigation */}
                  <div className="flex gap-2">
                    <button
                      onClick={prevTestimonial}
                      className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-navy hover:border-navy transition-colors duration-300"
                      aria-label="Testimonio anterior"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      onClick={nextTestimonial}
                      className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-navy hover:border-navy transition-colors duration-300"
                      aria-label="Siguiente testimonio"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'w-8 bg-gradient-to-r from-navy to-purple'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Ir al testimonio ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 ease-out delay-300 mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '500+', label: 'Pacientes atendidos' },
              { value: '98%', label: 'Recomiendan el servicio' },
              { value: '4.9', label: 'Calificación promedio' },
              { value: '10+', label: 'Años de experiencia' },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-2xl lg:text-3xl font-semibold text-gradient mb-1">
                  {stat.value}
                </div>
                <div className="text-xs lg:text-sm text-gray-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
