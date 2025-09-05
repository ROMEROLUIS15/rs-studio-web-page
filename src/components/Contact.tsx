import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Instagram, MessageCircle, Mail, Phone, MapPin, Clock } from "lucide-react";

const Contact = () => {
  const contactMethods = [
    {
      icon: Instagram,
      title: "Instagram",
      description: "Síguenos para ver nuestros últimos trabajos",
      action: "@rsstudio.ve",
      link: "https://instagram.com/rsstudio.ve",
      color: "from-pink-500 to-purple-600"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      description: "Agenda tu cita por WhatsApp",
      action: "+58 4247093000",
      link: "https://wa.me/584247093000?text=Hola, me gustaría agendar una cita",
      color: "from-green-500 to-green-600"
    },
    {
      icon: Mail,
      title: "Email",
      description: "Escríbenos para más información",
      action: "rsstudio.ve@gmail.com",
      link: "mailto:rsstudio.ve@gmail.com",
      color: "from-blue-500 to-blue-600"
    }
  ];

  const businessInfo = [
    {
      icon: MapPin,
      title: "Dirección",
      info: "Calle 21 con Av 3 Independencia\nC.C. Galerías de Antaño, Local 19"
    },
    {
      icon: Clock,
      title: "Horarios",
      info: "Lun - Vie: 9:00 am - 6:00 pm\nSáb: 9:00 m- 5:00 pm\nDom: Cerrado"
    },
    {
      icon: Phone,
      title: "Teléfono",
      info: "+58 4247093000"
    }
  ];

  return (
    <section id="contact" className="section-padding beauty-gradient">
      <div className="container-beauty">
        {/* Header */}
        <div className="text-center mb-16 slide-up">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Contáctanos
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-dark mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            ¿Lista para tu próximo tratamiento? Contáctanos a través de cualquiera de nuestros canales
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {contactMethods.map((method, index) => (
            <Card key={index} className="card-elegant border-0 text-center group hover:scale-105 transition-all duration-300">
              <div className="p-8">
                {/* Icon */}
                <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-r ${method.color} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <method.icon className="w-8 h-8 text-white" />
                </div>
                
                {/* Content */}
                <h3 className="font-playfair text-xl font-semibold mb-3 text-foreground">
                  {method.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {method.description}
                </p>
                <p className="font-medium text-foreground mb-6">
                  {method.action}
                </p>
                
                {/* CTA Button */}
                <a
                  href={method.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <Button className="btn-beauty">
                    Contactar
                  </Button>
                </a>
              </div>
            </Card>
          ))}
        </div>

        {/* Business Info & Map */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Business Information */}
          <div className="slide-up">
            <h3 className="font-playfair text-3xl font-semibold mb-8 text-foreground">
              Información del Estudio
            </h3>
            
            <div className="space-y-6">
              {businessInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <info.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{info.title}</h4>
                    <p className="text-muted-foreground whitespace-pre-line">{info.info}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Special Note */}
            <div className="mt-8 p-6 bg-gradient-to-r from-primary/5 to-accent/10 rounded-2xl border border-primary/10">
              <h4 className="font-semibold text-foreground mb-2">Nota Importante</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Para garantizar la mejor atención, trabajamos únicamente con cita previa. 
                Te recomendamos reservar con anticipación, especialmente durante fines de semana.
              </p>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="slide-up">
            <div className="card-elegant rounded-2xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                <h4 className="font-playfair text-xl font-semibold mb-2 text-foreground">
                  Ubicación del Estudio
                </h4>
                <p className="text-muted-foreground mb-6">
                  Mapa interactivo próximamente
                </p>
                <Button 
                  onClick={() => window.open('https://maps.google.com/?q=Calle+21+con+Av+3+Independencia+CC+Galerias+de+Antaño+Local+19', '_blank')}
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Ver en Google Maps
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center mt-16 slide-up">
          <div className="card-elegant rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="font-playfair text-3xl font-semibold mb-4 text-foreground">
              ¿Tienes alguna pregunta?
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              No dudes en contactarnos. Estamos aquí para resolver todas tus dudas y ayudarte 
              a elegir el tratamiento perfecto para ti.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://wa.me/584247093000?text=Tengo una pregunta sobre los servicios" target="_blank" rel="noopener noreferrer">
                <Button className="btn-beauty">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Preguntar por WhatsApp
                </Button>
              </a>
              <a href="mailto:rsstudio.ve@gmail.com">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  <Mail className="w-4 h-4 mr-2" />
                  Enviar Email
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;