import { useCallback, useEffect, useState } from "react";
import { motion } from "motion/react";
import useEmblaCarousel from "embla-carousel-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Sparkles, MessageCircle, Maximize2, ArrowLeft, ArrowRight, Tag } from "lucide-react";
import { openWhatsAppBooking } from "@/lib/whatsapp";

interface GalleryProps {
  onOpenStyleAdvisor?: () => void;
}

interface GalleryItem {
  id: number;
  title: string;
  category: "Cejas" | "Pestañas" | "Uñas";
  image: string;
  description: string;
  technique: string;
  matchedCronixService: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: "Microblading Hiperrealista",
    category: "Cejas",
    image: "/cejas 1.jpeg",
    description: "Reconstrucción y diseño de arco según visagismo facial con trazos finos que se mimetizan con el vello natural.",
    technique: "Microblading",
    matchedCronixService: "Microblading",
  },
  {
    id: 2,
    title: "Extensiones Volumen Ruso 4D",
    category: "Pestañas",
    image: "/pestañas 3.jpeg",
    description: "Diseño con abanicos hechos a mano, efecto ojo de gato con curvatura D para máxima densidad y definición.",
    technique: "Volumen Ruso",
    matchedCronixService: "Volumen Ruso",
  },
  {
    id: 3,
    title: "Laminado Orgánico + Tinte",
    category: "Cejas",
    image: "/cejas 2.jpeg",
    description: "Direccionamiento de vello rebelde con fijación orgánica y tinte vegetal para cejas visualmente más densas y peinadas.",
    technique: "Laminado de Cejas",
    matchedCronixService: "Laminado de Cejas",
  },
  {
    id: 4,
    title: "Lifting de Pestañas + Baño de Keratina",
    category: "Pestañas",
    image: "/pestañas 2.jpeg",
    description: "Curvatura permanente sobre pestaña natural con infusión de vitaminas y tinte negro profundo.",
    technique: "Lifting de Pestañas",
    matchedCronixService: "Lifting de Pestañas",
  },
  {
    id: 5,
    title: "Extensiones Clásicas",
    category: "Pestañas",
    image: "/pestañas.jpeg",
    description: "Look natural para el día a día. Aplicación 1:1 preservando la salud de la pestaña biológica.",
    technique: "Extensiones Clásicas",
    matchedCronixService: "Extensiones Clásicas",
  },
  {
    id: 6,
    title: "Manicura Rusa + Gel Polish Nude",
    category: "Uñas",
    image: "/uñas 1.jpeg",
    description: "Limpieza profunda de cutículas con torno, base rubber de nivelación y esmaltado bajo cutícula de acabado cristalino.",
    technique: "Gel Polish Semipermanente",
    matchedCronixService: "Gel Polish Semipermanente",
  },
];

const CATEGORIES = ["Todos", "Cejas", "Pestañas", "Uñas"] as const;

const Gallery = ({ onOpenStyleAdvisor }: GalleryProps) => {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("Todos");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    dragFree: true,
  });

  const filteredItems =
    selectedCategory === "Todos"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const updateScrollButtons = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    updateScrollButtons();
    emblaApi.on("select", updateScrollButtons);
    emblaApi.on("reInit", updateScrollButtons);
    return () => {
      emblaApi.off("select", updateScrollButtons);
      emblaApi.off("reInit", updateScrollButtons);
    };
  }, [emblaApi, updateScrollButtons]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.reInit();
    emblaApi.scrollTo(0);
  }, [selectedCategory, emblaApi]);

  return (
    <section
      id="gallery"
      className="section-padding scroll-mt-20 bg-white text-[#120E0B] border-b border-border overflow-hidden"
    >
      <div className="container-beauty">
        {/* Header & segmented category filter */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div className="space-y-3 max-w-xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary-dark">
              <span className="w-5 h-px bg-primary-dark" />
              Resultados reales en cabina
            </span>
            <h2 className="font-display font-semibold text-4xl sm:text-5xl leading-[1.06] tracking-[-0.03em] text-[#120E0B]">
              Trabajos que hablan por cada técnica.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex flex-wrap gap-1 p-1 rounded-full bg-[#F4F1EC] border border-border">
              {CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors z-10 ${
                      isSelected ? "text-white" : "text-[#595049] hover:text-[#120E0B]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="gallery-category-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#120E0B] -z-10"
                      />
                    )}
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                disabled={!canScrollPrev}
                className="p-2.5 rounded-full border border-border bg-white text-[#120E0B] disabled:opacity-35 hover:border-[#120E0B] transition-colors"
                aria-label="Deslizar galería hacia atrás"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                disabled={!canScrollNext}
                className="p-2.5 rounded-full border border-border bg-white text-[#120E0B] disabled:opacity-35 hover:border-[#120E0B] transition-colors"
                aria-label="Deslizar galería hacia adelante"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Filmstrip interactivo con elevación 3D */}
        <div className="overflow-hidden cursor-grab active:cursor-grabbing py-2" ref={emblaRef}>
          <div className="flex gap-5 sm:gap-6">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={`${selectedCategory}-${item.id}`}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -8 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="flex-[0_0_82%] sm:flex-[0_0_46%] lg:flex-[0_0_32%] min-w-0"
              >
                <button
                  type="button"
                  onClick={() => setActiveItem(item)}
                  className="w-full text-left group focus:outline-none"
                >
                  <div className="aspect-[3/4] rounded-3xl overflow-hidden bg-obsidian border border-border relative mb-4 shadow-[0_14px_34px_-12px_rgba(14,10,7,0.18)] group-hover:shadow-[0_26px_55px_-15px_rgba(14,10,7,0.35)] transition-shadow duration-500">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E0A07]/85 via-transparent to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-500" />

                    <div className="absolute top-4 left-4">
                      <Badge className="bg-black/60 text-white backdrop-blur-md border border-white/15 font-medium text-xs">
                        {item.category}
                      </Badge>
                    </div>

                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <span className="p-2.5 rounded-full bg-white text-[#120E0B] flex items-center shadow-lg">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1 px-1">
                    <h3 className="font-display font-semibold text-xl text-[#120E0B] group-hover:text-primary-dark transition-colors truncate">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#595049] line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Lightbox Modal */}
        <Dialog open={!!activeItem} onOpenChange={(open) => !open && setActiveItem(null)}>
          <DialogContent className="max-w-2xl p-0 overflow-hidden bg-white border-border rounded-3xl">
            {activeItem && (
              <div>
                <div className="max-h-[60vh] overflow-hidden bg-obsidian flex items-center justify-center relative">
                  <img
                    src={activeItem.image}
                    alt={activeItem.title}
                    className="w-full h-full max-h-[60vh] object-contain"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-black/70 text-white font-semibold text-xs border border-white/15">
                      {activeItem.category}
                    </Badge>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <DialogHeader className="text-left mb-4">
                    <DialogTitle className="font-display font-semibold text-2xl text-[#120E0B]">
                      {activeItem.title}
                    </DialogTitle>
                    <DialogDescription className="text-primary-dark font-medium text-sm flex items-center gap-1.5 mt-1">
                      <Tag className="w-4 h-4" />
                      <span>Técnica: {activeItem.technique}</span>
                    </DialogDescription>
                  </DialogHeader>

                  <p className="text-[#595049] text-sm leading-relaxed mb-6">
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
                      className="btn-beauty flex-1 flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Agendar este look</span>
                    </Button>
                    {onOpenStyleAdvisor && (
                      <Button
                        variant="outline"
                        onClick={() => {
                          setActiveItem(null);
                          onOpenStyleAdvisor();
                        }}
                        className="rounded-full border-[#120E0B]/25 text-[#120E0B] gap-1.5"
                      >
                        <Sparkles className="w-4 h-4 text-primary-dark" />
                        <span>Explorar guía de estilo</span>
                      </Button>
                    )}
                    <Button
                      variant="ghost"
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
