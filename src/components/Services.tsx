import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, DollarSign, Check, MessageCircle, Sparkles } from "lucide-react";
import { SERVICES_CATALOG, ServiceItem } from "@/data/catalog";
import { openWhatsAppBooking } from "@/lib/whatsapp";

interface ServicesProps {
  onOpenStyleAdvisor: () => void;
}

const Services = ({ onOpenStyleAdvisor }: ServicesProps) => {
  const [activeCategory, setActiveCategory] = useState<"todos" | "pestanas" | "cejas" | "unas">("todos");

  const filteredServices = activeCategory === "todos"
    ? SERVICES_CATALOG
    : SERVICES_CATALOG.filter((s) => s.category === activeCategory);

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case "pestanas": return "Pestañas";
      case "cejas": return "Cejas";
      case "unas": return "Uñas";
      default: return cat;
    }
  };

  const formatDuration = (mins: number) => {
    if (mins >= 60) {
      const hours = Math.floor(mins / 60);
      const remaining = mins % 60;
      return remaining > 0 ? `${hours}h ${remaining}m` : `${hours}h`;
    }
    return `${mins} min`;
  };

  return (
    <section id="services" className="section-padding beauty-gradient">
      <div className="container-beauty">

        {/* Section Header */}
        <div className="text-center mb-16 slide-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 text-xs font-semibold uppercase tracking-wider text-primary mb-3">
            Catálogo Profesional
          </div>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nuestros Tratamientos
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-primary-dark mx-auto mb-6 rounded-full" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Técnicas certificadas con productos de grado cosmético premium para garantizar máxima retención, salud y acabado natural.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {([
              { id: "todos", label: "Todos los Servicios" },
              { id: "pestanas", label: "Pestañas" },
              { id: "cejas", label: "Cejas" },
              { id: "unas", label: "Uñas & Manicura" },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === tab.id
                    ? "bg-primary text-primary-foreground shadow-md scale-105"
                    : "bg-card hover:bg-muted text-muted-foreground border border-border"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service: ServiceItem) => (
            <Card
              key={service.id}
              className="card-elegant overflow-hidden flex flex-col justify-between group rounded-2xl"
            >
              <div>
                {/* Image & Tags */}
                <div className="h-56 relative overflow-hidden bg-muted">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                    <Badge className="bg-background/90 text-foreground backdrop-blur-sm border-0 font-medium text-xs">
                      {getCategoryLabel(service.category)}
                    </Badge>
                    {service.isPopular && (
                      <Badge className="bg-primary text-primary-foreground border-0 font-medium text-xs">
                        Favorito
                      </Badge>
                    )}
                  </div>

                  {/* Price & Duration overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <div className="flex items-center gap-1.5 text-xs font-medium bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full">
                      <Clock className="w-3.5 h-3.5 text-primary-light" />
                      <span>{formatDuration(service.durationMin)}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-white/80 block -mb-1">Base</span>
                      <span className="font-playfair text-xl font-bold">${service.basePriceUSD}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-playfair text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start text-xs text-muted-foreground">
                        <Check className="w-4 h-4 text-primary mr-2 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0 border-t border-border/40 mt-auto">
                <Button
                  onClick={() => openWhatsAppBooking({ serviceName: service.cronixName })}
                  className="w-full btn-beauty text-sm py-2.5 mt-4 flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Agendar este Servicio</span>
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* AI Advisor Banner */}
        <div className="mt-16 slide-up">
          <div className="card-elegant rounded-3xl p-8 sm:p-10 max-w-3xl mx-auto text-center border-primary/20 relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-foreground mb-3">
                ¿No estás segura de qué técnica elegir?
              </h3>
              <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto mb-6 leading-relaxed">
                Subí una foto de inspiración de Instagram o Pinterest. Nuestro asesor inteligente te recomendará el servicio exacto del catálogo con su precio y tiempo de sesión.
              </p>
              <Button
                onClick={onOpenStyleAdvisor}
                className="btn-beauty px-8 py-3 text-base inline-flex items-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                <span>Probar Asesor de Estilo con IA</span>
              </Button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Services;
