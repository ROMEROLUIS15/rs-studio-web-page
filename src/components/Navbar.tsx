import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, MessageCircle, Menu, X } from "lucide-react";
import { openWhatsAppBooking } from "@/lib/whatsapp";

interface NavbarProps {
  onOpenStyleAdvisor: () => void;
}

const Navbar = ({ onOpenStyleAdvisor }: NavbarProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-md border-b border-border/60 transition-all">
      <div className="container-beauty px-6 lg:px-10 h-20 flex items-center justify-between">
        {/* Brand */}
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="cursor-pointer flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-full overflow-hidden border border-primary/40 shadow-sm">
            <img
              src="/lovable-uploads/007a4d32-a475-48e1-9871-4470f129c7f9.png"
              alt="R.S Studio's"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="font-playfair text-xl md:text-2xl font-bold tracking-tight text-foreground block">
              R.S Studio's
            </span>
            <span className="text-[11px] uppercase tracking-widest text-primary font-medium block -mt-1">
              Pestañas & Uñas
            </span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollTo("services")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Servicios
          </button>
          <button
            onClick={() => scrollTo("gallery")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Galería
          </button>
          <button
            onClick={() => scrollTo("about")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Sobre Mí
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Ubicación
          </button>
        </nav>

        {/* Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <Button
            onClick={onOpenStyleAdvisor}
            variant="outline"
            className="rounded-full border-primary/40 hover:bg-primary/10 text-primary gap-2 text-sm px-4"
          >
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span>Encontrá tu estilo</span>
          </Button>
          <Button
            onClick={() => openWhatsAppBooking({ source: "direct" })}
            className="btn-beauty text-sm px-5 py-2.5 flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Agendar Cita</span>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex sm:hidden items-center gap-2">
          <Button
            onClick={onOpenStyleAdvisor}
            size="sm"
            variant="ghost"
            className="text-primary p-2"
            title="Asesor de Estilo"
          >
            <Sparkles className="w-5 h-5 text-primary" />
          </Button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-foreground focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-border bg-background/95 backdrop-blur-lg px-6 py-6 space-y-4 animate-in slide-in-from-top-4">
          <div className="flex flex-col space-y-3">
            <button
              onClick={() => scrollTo("services")}
              className="text-left py-2 font-medium text-foreground hover:text-primary transition-colors"
            >
              Servicios & Precios
            </button>
            <button
              onClick={() => scrollTo("gallery")}
              className="text-left py-2 font-medium text-foreground hover:text-primary transition-colors"
            >
              Galería de Trabajos
            </button>
            <button
              onClick={() => scrollTo("about")}
              className="text-left py-2 font-medium text-foreground hover:text-primary transition-colors"
            >
              Sobre Estefani
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="text-left py-2 font-medium text-foreground hover:text-primary transition-colors"
            >
              Contacto & Horarios
            </button>
          </div>
          <div className="pt-4 border-t border-border flex flex-col gap-3">
            <Button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenStyleAdvisor();
              }}
              variant="outline"
              className="w-full rounded-full border-primary/50 text-primary gap-2 justify-center"
            >
              <Sparkles className="w-4 h-4" />
              <span>Encontrá tu estilo con IA</span>
            </Button>
            <Button
              onClick={() => {
                setMobileMenuOpen(false);
                openWhatsAppBooking({ source: "direct" });
              }}
              className="w-full btn-beauty gap-2 justify-center"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Agendar por WhatsApp</span>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
