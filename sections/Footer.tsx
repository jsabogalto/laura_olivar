import { Heart, Instagram, Linkedin, Facebook } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    navegacion: [
      { name: 'Inicio', href: '#hero' },
      { name: 'Sobre mí', href: '#about' },
      { name: 'Servicios', href: '#services' },
      { name: 'Testimonios', href: '#testimonials' },
      { name: 'Contacto', href: '#contact' },
    ],
    servicios: [
      { name: 'Terapia Individual', href: '#services' },
      { name: 'Terapia de Pareja', href: '#services' },
      { name: 'Adolescentes', href: '#services' },
      { name: 'Desarrollo Personal', href: '#services' },
    ],
    legal: [
      { name: 'Política de privacidad', href: '#' },
      { name: 'Términos de servicio', href: '#' },
      { name: 'Código de ética', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Facebook, href: '#', label: 'Facebook' },
  ];

  return (
    <footer className="relative bg-navy text-white overflow-hidden">
      {/* Top gradient line */}
      <div className="h-1 bg-gradient-to-r from-gold via-coral to-purple" />

      <div className="section-padding py-16 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
            {/* Brand */}
            <div className="lg:col-span-1">
              <a href="#hero" className="inline-block mb-6">
                <span className="text-2xl font-semibold tracking-tight">
                  Laura Olivar
                </span>
              </a>
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                Psicóloga clínica comprometida con tu bienestar emocional. 
                Un espacio seguro para tu crecimiento personal.
              </p>
              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors duration-300"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-6">
                Navegación
              </h4>
              <ul className="space-y-3">
                {footerLinks.navegacion.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/70 hover:text-white text-sm transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-6">
                Servicios
              </h4>
              <ul className="space-y-3">
                {footerLinks.servicios.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/70 hover:text-white text-sm transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-6">
                Legal
              </h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/70 hover:text-white text-sm transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-white/50 text-sm text-center md:text-left">
                © {currentYear} Laura Olivar. Todos los derechos reservados.
              </p>
              <p className="text-white/50 text-sm flex items-center gap-1">
                Hecho con <Heart className="w-4 h-4 text-coral fill-coral" /> en Bogotá, Colombia
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-purple/20 to-transparent rounded-full blur-3xl pointer-events-none" />
    </footer>
  );
};

export default Footer;
