import { Button } from "@/components/ui/button";
import { Instagram, MessageCircle, Mail } from "lucide-react";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen hero-gradient flex items-center section-padding">
      <div className="container-beauty">
        <div className="text-center fade-in">
          {/* Logo */}
          <div className="mb-8">
            <img 
              src="/lovable-uploads/007a4d32-a475-48e1-9871-4470f129c7f9.png" 
              alt="R.S Studio's Logo" 
              className="mx-auto w-64 h-64 object-cover rounded-full float shadow-lg"
            />
          </div>
          
          {/* Main Title */}
          <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6 text-foreground">
            R.S Studio's
          </h1>
          
          {/* Subtitle */}
          <p className="font-inter text-xl md:text-2xl text-muted-foreground mb-4 max-w-2xl mx-auto">
            Especialistas en Pestañas, Uñas y Microblading
          </p>
          
          {/* Description */}
          <p className="font-inter text-lg text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            Realza tu belleza natural con nuestros tratamientos profesionales. 
            Experiencia, calidad y atención personalizada para que te veas y te sientas increíble.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button 
              onClick={() => scrollToSection('gallery')}
              className="btn-beauty text-lg"
              size="lg"
            >
              Ver Trabajos
            </Button>
            <Button 
              onClick={() => scrollToSection('contact')}
              variant="outline" 
              size="lg"
              className="text-lg border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              Contactar
            </Button>
          </div>
          
          {/* Social Links */}
          <div className="flex justify-center gap-6">
            <a 
              href="https://instagram.com/rsstudio.ve" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-300 hover:scale-110"
            >
              <Instagram className="w-6 h-6 text-primary" />
            </a>
            <a 
              href="https://wa.me/584247093000" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-300 hover:scale-110"
            >
              <MessageCircle className="w-6 h-6 text-primary" />
            </a>
            <a 
              href="mailto:rsstuido.ve@gmail.com"
              className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-300 hover:scale-110"
            >
              <Mail className="w-6 h-6 text-primary" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;