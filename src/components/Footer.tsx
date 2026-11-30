import { Instagram, MessageCircle, Mail, Heart, Sparkles } from "lucide-react";
import { BUSINESS_CONFIG } from "@/data/catalog";
import { openWhatsAppBooking } from "@/lib/whatsapp";

interface FooterProps {
  onOpenStyleAdvisor?: () => void;
}

const Footer = ({ onOpenStyleAdvisor }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground text-background/90 pt-16 pb-12 border-t border-border/20">
      <div className="container-beauty px-6 lg:px-10">
        <div className="grid md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full overflow-hidden border border-background/30">
                <img
                  src="/lovable-uploads/007a4d32-a475-48e1-9871-4470f129c7f9.png"
                  alt="R.S Studio's"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-playfair text-2xl font-bold tracking-tight text-background">
                {BUSINESS_CONFIG.name}
              </h3>
            </div>
            <p className="text-background/70 text-sm max-w-sm leading-relaxed">
              Especialistas en extensiones de pestañas, visagismo de cejas y manicura rusa de alta gama en Mérida. Cuidado de tu salud estética con acabados de nivel internacional.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenStyleAdvisor}
                className="inline-flex items-center gap-2 text-xs font-medium text-primary-light hover:text-white transition-colors bg-white/5 border border-white/10 px-3 py-1.5 rounded-full"
              >
                <Sparkles className="w-3.5 h-3.5 text-primary-light" />
                <span>¿Dudas con tu estilo? Consultá al Asesor IA</span>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-background text-sm mb-4 tracking-wide uppercase">
              Navegación
            </h4>
            <ul className="space-y-2.5 text-sm text-background/70">
              <li>
                <button onClick={() => scrollTo("services")} className="hover:text-background transition-colors">
                  Servicios & Precios
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo("gallery")} className="hover:text-background transition-colors">
                  Galería de Trabajos
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo("about")} className="hover:text-background transition-colors">
                  Sobre Estefani
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo("contact")} className="hover:text-background transition-colors">
                  Ubicación & Horarios
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-semibold text-background text-sm mb-4 tracking-wide uppercase">
              Contacto
            </h4>
            <div className="space-y-2 text-sm text-background/70">
              <p className="line-clamp-2">{BUSINESS_CONFIG.address}</p>
              <p className="font-medium text-background">+58 424 709 3000</p>
              <p>{BUSINESS_CONFIG.email}</p>
            </div>

            <div className="flex items-center gap-3 mt-5">
              <a
                href={BUSINESS_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-background transition-colors"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <button
                onClick={() => openWhatsAppBooking({ source: "direct" })}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-background transition-colors"
                title="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
              <a
                href={`mailto:${BUSINESS_CONFIG.email}`}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-background transition-colors"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom divider & copyright */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-background/50">
          <p>© {currentYear} R.S Studio's • Mérida, Venezuela. Todos los derechos reservados.</p>
          <p className="flex items-center gap-1.5">
            <span>Enlazado de forma inteligente con Cronix</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              Hecho con <Heart className="w-3.5 h-3.5 text-primary-light fill-primary-light" /> para realzar tu belleza
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
