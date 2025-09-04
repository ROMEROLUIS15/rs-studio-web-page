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
          <div className="mb-8 relative">
            <div className="relative mx-auto w-64 h-64 rounded-full bg-gradient-to-br from-white/30 via-pink-soft/40 to-accent/30 backdrop-blur-sm p-6 shadow-2xl">
              {/* Gradient overlay for seamless integration */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-transparent via-white/10 to-pink-medium/20"></div>
              
              {/* Logo with soft edges */}
              <img 
                src="/lovable-uploads/007a4d32-a475-48e1-9871-4470f129c7f9.png" 
                alt="R.S Studio's Logo" 
                className="relative w-full h-full object-contain drop-shadow-lg float mix-blend-multiply"
                style={{
                  filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.1))',
                }}
              />
              
              {/* Soft glow effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 via-transparent to-pink-medium/20 blur-xl"></div>
            </div>
            
            {/* Ambient background glow */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-radial from-primary/20 via-pink-soft/10 to-transparent rounded-full blur-3xl -z-10"></div>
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
              href="https://instagram.com/rs_studios" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-300 hover:scale-110"
            >
              <Instagram className="w-6 h-6 text-primary" />
            </a>
            <a 
              href="https://wa.me/1234567890" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-300 hover:scale-110"
            >
              <MessageCircle className="w-6 h-6 text-primary" />
            </a>
            <a 
              href="mailto:contacto@rsstudios.com"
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