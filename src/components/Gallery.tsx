import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Sparkles, MessageCircle, Maximize2, Tag } from "lucide-react";
import { openWhatsAppBooking } from "@/lib/whatsapp";

interface GalleryItem {
  id: number;
  title: string;
  category: "Pestañas" | "Cejas" | "Uñas";
  image: string;
  description: string;
  technique: string;
  matchedCronixService: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: "Extensiones Volumen Ruso 4D",
    category: "Pestañas",
    image: "/pestañas 3.jpeg",
    description: "Diseño con abanicos hechos a mano, efecto ojo de gato (Cat Eye) con curvatura D para máxima densidad y definición.",
    technique: "Volumen Ruso",
    matchedCronixService: "Volumen Ruso",
  },
  {
    id: 2,
    title: "Microblading Pelo a Pelo Hiperrealista",
    category: "Cejas",
    image: "/cejas 1.jpeg",
    description: "Reconstrucción y diseño de arco según visagismo facial con trazos finos que se mimetizan con el vello natural.",
    technique: "Microblading",
    matchedCronixService: "Microblading",
  },
  {
    id: 3,
    title: "Manicura Rusa + Gel Polish Nude",
    category: "Uñas",
    image: "/uñas 1.jpeg",
    description: "Limpieza profunda de cutículas con torno, base rubber de nivelación y esmaltado bajo cutícula de acabado cristalino.",
    technique: "Gel Polish Semipermanente",
    matchedCronixService: "Gel Polish Semipermanente",
  },
  {
    id: 4,
    title: "Extensiones Clásicas Efecto Rímel",
    category: "Pestañas",
    image: "/pestañas.jpeg",
    description: "Look natural para el día a día. Aplicación 1:1 preservando la salud de la pestaña biológica.",
    technique: "Extensiones Clásicas",
    matchedCronixService: "Extensiones Clásicas",
  },
  {
    id: 5,
    title: "Laminado Orgánico + Tinte",
    category: "Cejas",
    image: "/cejas 2.jpeg",
    description: "Direccionamiento de vello rebelde con fijación orgánica y tinte vegetal para cejas visualmente más densas y peinadas.",
    technique: "Laminado de Cejas",
    matchedCronixService: "Laminado de Cejas",
  },
  {
    id: 6,
    title: "Lifting de Pestañas + Baño de Keratina",
    category: "Pestañas",
    image: "/pestañas 2.jpeg",
    description: "Curvatura permanente sobre pestaña natural con infusión de vitaminas y tinte negro azulado.",
    technique: "Lifting de Pestañas",
    matchedCronixService: "Lifting de Pestañas",
  },
];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const categories = ["Todos", "Pestañas", "Cejas", "Uñas"];

  const filteredItems = selectedCategory === "Todos"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Pestañas":
        return "bg-primary/10 text-primary border-primary/20";
      case "Uñas":
        return "bg-accent text-accent-foreground border-accent";
      case "Cejas":
        return "bg-amber-500/10 text-amber-700 border-amber-200";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <section id="gallery" className="section-padding bg-background border-t border-border/50">
      <div className="container-beauty">
        {/* Header */}
        <div className="text-center mb-14 slide-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 text-xs font-semibold uppercase tracking-wider text-primary mb-3">
            Resultados Reales
          </div>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Galería de Trabajos
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-primary-dark mx-auto mb-6 rounded-full" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Cada servicio es diseñado exclusivamente para la armonía de tus facciones. Clic en cualquier trabajo para ver detalles técnicos.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground shadow-md scale-105"
                    : "bg-card hover:bg-muted text-muted-foreground border border-border"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredItems.map((item) => (
            <Card
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="card-elegant overflow-hidden group cursor-pointer rounded-2xl border-border/70 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Aspect Square Image Container */}
              <div className="aspect-[4/3] bg-muted relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                {/* Badges */}
                <div className="absolute top-3 left-3">
                  <Badge className={`${getCategoryColor(item.category)} font-medium text-xs backdrop-blur-md`}>
                    {item.category}
                  </Badge>
                </div>

                {/* Hover overlay hint */}
                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="p-2 rounded-full bg-background/80 backdrop-blur-md text-foreground flex items-center shadow-md">
                    <Maximize2 className="w-4 h-4 text-primary" />
                  </span>
                </div>
              </div>

              {/* Text Card */}
              <div className="p-5">
                <h3 className="font-playfair text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
                  <Tag className="w-3.5 h-3.5 text-primary" />
                  <span>{item.technique}</span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Lightbox Modal */}
        <Dialog open={!!activeItem} onOpenChange={(open) => !open && setActiveItem(null)}>
          <DialogContent className="max-w-2xl p-0 overflow-hidden bg-card border-border rounded-3xl">
            {activeItem && (
              <div>
                <div className="max-h-[60vh] overflow-hidden bg-black flex items-center justify-center relative">
                  <img
                    src={activeItem.image}
                    alt={activeItem.title}
                    className="w-full h-full max-h-[60vh] object-contain"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className={`${getCategoryColor(activeItem.category)} font-semibold text-xs`}>
                      {activeItem.category}
                    </Badge>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <DialogHeader className="text-left mb-4">
                    <DialogTitle className="font-playfair text-2xl font-bold text-foreground">
                      {activeItem.title}
                    </DialogTitle>
                    <DialogDescription className="text-primary font-medium text-sm flex items-center gap-1 mt-1">
                      <Sparkles className="w-4 h-4" />
                      <span>Técnica: {activeItem.technique}</span>
                    </DialogDescription>
                  </DialogHeader>

                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {activeItem.description}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
                    <Button
                      onClick={() => {
                        setActiveItem(null);
                        openWhatsAppBooking({
                          serviceName: activeItem.matchedCronixService,
                          source: "direct",
                        });
                      }}
                      className="btn-beauty w-full flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Agendar un look como este por WhatsApp</span>
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setActiveItem(null)}
                      className="rounded-full"
                    >
                      Cerrar
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Gallery;
