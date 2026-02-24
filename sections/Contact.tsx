'use client';

import { useEffect, useRef, useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Teléfono',
      content: '+57 300 123 4567',
      href: 'tel:+573001234567',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'contacto@lauraolivar.com',
      href: 'mailto:contacto@lauraolivar.com',
    },
    {
      icon: MapPin,
      title: 'Ubicación',
      content: 'Bogotá, Colombia',
      href: '#',
    },
    {
      icon: Clock,
      title: 'Horario',
      content: 'Lun - Vie: 8:00 - 18:00',
      href: '#',
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-gradient-to-b from-white to-gray-50/50 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-navy/5 to-transparent" />
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-bl from-coral/5 to-transparent" />
      </div>

      <div className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="reveal opacity-0 translate-y-6 transition-all duration-700 ease-out text-center mb-16 lg:mb-20">
            <span className="inline-block text-sm font-medium text-coral tracking-wider uppercase mb-4">
              Contacto
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-navy tracking-tight mb-6">
              Comienza tu proceso de <span className="text-gradient">transformación</span>
            </h2>
            <p className="max-w-2xl mx-auto text-gray-600 text-lg">
              Estoy aquí para acompañarte. Agenda tu primera consulta o escríbeme 
              para resolver tus dudas.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div className="reveal opacity-0 translate-y-6 transition-all duration-700 ease-out delay-100 lg:col-span-2">
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="group flex items-start gap-4 p-4 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-navy/10 to-purple/10 flex items-center justify-center group-hover:from-navy group-hover:to-purple transition-all duration-300">
                      <item.icon className="w-5 h-5 text-navy group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 mb-1">
                        {item.title}
                      </h4>
                      <p className="text-base font-medium text-navy group-hover:text-coral transition-colors duration-300">
                        {item.content}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Note */}
              <div className="mt-10 p-6 rounded-2xl bg-gradient-to-br from-navy/5 to-purple/5 border border-navy/10">
                <p className="text-sm text-gray-600 leading-relaxed">
                  <strong className="text-navy">Nota importante:</strong> Las sesiones 
                  pueden realizarse de manera presencial en mi consultorio en Bogotá o 
                  de forma virtual para tu comodidad.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="reveal opacity-0 translate-y-6 transition-all duration-700 ease-out delay-200 lg:col-span-3">
              <div className="bg-white rounded-3xl shadow-xl shadow-navy/5 p-8 lg:p-10 border border-gray-100">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-semibold text-navy mb-3">
                      ¡Mensaje enviado!
                    </h3>
                    <p className="text-gray-600">
                      Gracias por contactarme. Te responderé lo antes posible.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-navy font-medium">
                          Nombre completo
                        </Label>
                        <Input
                          id="name"
                          type="text"
                          placeholder="Tu nombre"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                          className="h-12 rounded-xl border-gray-200 focus:border-navy focus:ring-navy/20"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-navy font-medium">
                          Correo electrónico
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="tu@email.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                          className="h-12 rounded-xl border-gray-200 focus:border-navy focus:ring-navy/20"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-navy font-medium">
                        Teléfono (opcional)
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+57 300 000 0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="h-12 rounded-xl border-gray-200 focus:border-navy focus:ring-navy/20"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-navy font-medium">
                        ¿Cómo puedo ayudarte?
                      </Label>
                      <Textarea
                        id="message"
                        placeholder="Cuéntame un poco sobre ti y qué te gustaría trabajar..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        rows={5}
                        className="rounded-xl border-gray-200 focus:border-navy focus:ring-navy/20 resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full h-14 text-base font-medium bg-gradient-to-r from-navy to-purple hover:shadow-lg hover:shadow-navy/20 transition-all duration-300 rounded-xl"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Enviar mensaje
                    </Button>

                    <p className="text-xs text-center text-gray-400">
                      Al enviar este formulario, aceptas nuestra política de privacidad.
                    </p>
                  </form>
                )}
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

export default Contact;
