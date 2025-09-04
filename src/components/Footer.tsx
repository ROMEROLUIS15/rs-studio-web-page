import { Instagram, MessageCircle, Mail, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-foreground text-background section-padding">
      <div className="container-beauty">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="font-playfair text-2xl font-bold mb-4">R.S Studio's</h3>
            <p className="text-background/80 leading-relaxed">
              Tu belleza natural realzada con técnicas profesionales y atención personalizada.
            </p>
          </div>
          
          {/* Quick Links */}
          <div className="text-center">
            <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-background/80 hover:text-background transition-colors"
                >
                  About Me
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-background/80 hover:text-background transition-colors"
                >
                  Servicios
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-background/80 hover:text-background transition-colors"
                >
                  Galería
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-background/80 hover:text-background transition-colors"
                >
                  Contacto
                </button>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div className="text-center md:text-right">
            <h4 className="font-semibold mb-4">Contacto</h4>
            <div className="space-y-2 text-background/80">
              <p>Calle 21 con Av 3 Independencia</p>
              <p>C.C. Galerías de Antaño, Local 19</p>
              <p>+58 4247093000</p>
              <p>rsstuido.ve@gmail.com</p>
            </div>
            
            {/* Social Links */}
            <div className="flex justify-center md:justify-end gap-4 mt-6">
              <a 
                href="https://instagram.com/rsstudio.ve" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-background/10 hover:bg-background/20 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://wa.me/584247093000" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-background/10 hover:bg-background/20 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a 
                href="mailto:rsstuido.ve@gmail.com"
                className="p-2 rounded-full bg-background/10 hover:bg-background/20 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/60 text-sm">
              © {currentYear} R.S Studio's. Todos los derechos reservados.
            </p>
            <p className="text-background/60 text-sm flex items-center gap-1">
              Hecho con <Heart className="w-4 h-4 text-red-400" /> para realzar tu belleza
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;