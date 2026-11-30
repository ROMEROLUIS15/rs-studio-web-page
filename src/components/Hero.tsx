import { Button } from "@/components/ui/button";
import { Instagram, MessageCircle, Mail, Sparkles, Clock, MapPin, Award } from "lucide-react";
import { openWhatsAppBooking } from "@/lib/whatsapp";
import { BUSINESS_CONFIG } from "@/data/catalog";

interface HeroProps {
  onOpenStyleAdvisor: () => void;
}

const Hero = ({ onOpenStyleAdvisor }: HeroProps) => {
  return (
    <section className="relative overflow-hidden hero-gradient pt-8 pb-20 md:py-24 border-b border-border/50">
      {/* Decorative background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container-beauty px-6 lg:px-10 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left slide-up">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs md:text-sm font-medium text-primary mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Estudio Profesional • +7 Años de Experiencia</span>
            </div>

            {/* Main Title */}
            <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 leading-[1.12]">
              Realza tu mirada y tus manos con <span className="text-gradient-primary">precisión</span>.
            </h1>

            {/* Subtitle */}
            <p className="font-inter text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Tratamientos profesionales de extensiones de pestañas, diseño de cejas y manicura rusa de alta gama en Mérida. Cuidado de la salud natural y acabado impecable.
            </p>

            {/* The Two Main Action Paths */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-12">
              {/* Option 1: Already knows what they want -> Direct WhatsApp */}
              <Button
                onClick={() => openWhatsAppBooking({ source: "direct" })}
                size="lg"
                className="btn-beauty text-base w-full sm:w-auto flex items-center justify-center gap-2 h-14 px-8"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Agendar por WhatsApp</span>
              </Button>

              {/* Option 2: Has doubts or reference photo -> Style Advisor */}
              <Button
                onClick={onOpenStyleAdvisor}
                size="lg"
                variant="outline"
                className="btn-beauty-outline text-base w-full sm:w-auto flex items-center justify-center gap-2 h-14 px-7 border-primary/50 bg-background/80 hover:bg-primary/10"
              >
                <Sparkles className="w-5 h-5 text-primary" />
                <span>Encontrá tu estilo con IA</span>
              </Button>
            </div>

            {/* Quick Proof Pills */}
            <div className="pt-6 border-t border-border/70 flex flex-wrap justify-center lg:justify-start gap-6 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>C.C. Galerías de Antaño, Local 19</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span>Atención previa cita</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-primary" />
                <span>Materiales hipoalergénicos</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 flex justify-center slide-up">
            <div className="relative">
              {/* Main Circular/Arched Visual */}
              <div className="w-72 sm:w-84 md:w-96 aspect-square rounded-full p-2 bg-gradient-to-tr from-primary/30 via-accent to-primary/10 shadow-2xl float">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-background bg-card">
                  <img
                    src="/lovable-uploads/007a4d32-a475-48e1-9871-4470f129c7f9.png"
                    alt="R.S Studio's Logo y Estilo"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Floating Badge 1: Owner & Specialty */}
              <div className="absolute -bottom-4 -left-4 sm:left-0 bg-background/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-border/80 flex items-center gap-3 animate-in fade-in">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground">Por Estefani</p>
                  <p className="text-[11px] text-muted-foreground">Lash & Nail Master</p>
                </div>
              </div>

              {/* Floating Badge 2: Quick Socials */}
              <div className="absolute -top-3 -right-2 bg-background/90 backdrop-blur-md p-2 rounded-full shadow-lg border border-border/80 flex items-center gap-2">
                <a
                  href={BUSINESS_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full hover:bg-primary/10 transition-colors text-muted-foreground hover:text-primary"
                  title="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${BUSINESS_CONFIG.email}`}
                  className="p-2.5 rounded-full hover:bg-primary/10 transition-colors text-muted-foreground hover:text-primary"
                  title="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
