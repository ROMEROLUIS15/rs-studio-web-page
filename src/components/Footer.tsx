import { Instagram, MessageCircle, Mail, Sparkles } from "lucide-react";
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
    <footer className="bg-obsidian text-white/90 pt-16 pb-12">
      <div className="container-beauty px-6 lg:px-10">
        <div className="grid md:grid-cols-12 gap-10 mb-12">
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-gold/50 bg-white">
                <img
                  src="/lovable-uploads/007a4d32-a475-48e1-9871-4470f129c7f9.png"
                  alt="R.S Studio's"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-display font-semibold text-2xl text-white">
                {BUSINESS_CONFIG.name}
              </h3>
            </div>
            <p className="text-white/65 text-sm max-w-sm leading-relaxed">
              Especialistas en microblading, pelo a pelo, extensiones de pestañas y cuidado estético en Mérida. Atención 1 a 1 con Estefani.
            </p>
            {onOpenStyleAdvisor && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={onOpenStyleAdvisor}
                  className="inline-flex items-center gap-2 text-xs font-medium text-gold hover:text-white transition-colors bg-white/[0.06] border border-white/15 px-4 py-2 rounded-full"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>¿Dudas con tu estilo? Encontrá el tuyo</span>
                </button>
              </div>
            )}
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display font-semibold text-white text-sm">
              Recorrido
            </h4>
            <ul className="space-y-2 text-sm text-white/65">
              <li>
                <button type="button" onClick={() => scrollTo("services")} className="hover:text-gold transition-colors">
                  Servicios y precios
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo("about")} className="hover:text-gold transition-colors">
                  Sobre Estefani
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo("gallery")} className="hover:text-gold transition-colors">
                  Galería de trabajos
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo("contact")} className="hover:text-gold transition-colors">
                  Ubicación y horarios
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display font-semibold text-white text-sm">
              Contacto
            </h4>
            <div className="space-y-1.5 text-sm text-white/65">
              <p>{BUSINESS_CONFIG.address}</p>
              <p className="font-medium text-white tabular-nums">+58 424 709 3000</p>
              <p>{BUSINESS_CONFIG.email}</p>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={BUSINESS_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/[0.06] border border-white/15 hover:border-gold text-white hover:text-gold transition-colors"
                title="Instagram"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => openWhatsAppBooking({ source: "direct" })}
                className="p-2.5 rounded-full bg-white/[0.06] border border-white/15 hover:border-gold text-white hover:text-gold transition-colors"
                title="WhatsApp"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
              <a
                href={`mailto:${BUSINESS_CONFIG.email}`}
                className="p-2.5 rounded-full bg-white/[0.06] border border-white/15 hover:border-gold text-white hover:text-gold transition-colors"
                title="Correo"
                aria-label="Correo"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/50">
          <p>© {currentYear} R.S Studio&apos;s · Mérida, Venezuela.</p>
          <p>Agenda confirmada vía WhatsApp con Cronix ({BUSINESS_CONFIG.slug})</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
