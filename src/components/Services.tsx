import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { Button } from "@/components/ui/button";
import { Check, Clock, MessageCircle, Sparkles } from "lucide-react";
import { SERVICES_CATALOG, type CatalogItem } from "@/data/catalog";
import { openWhatsAppBooking } from "@/lib/whatsapp";
import Tilt3DCard from "@/components/Tilt3DCard";

interface ServicesProps {
  onOpenStyleAdvisor: () => void;
}

type CategoryTab = "mirada" | "cejas" | "pestanas" | "unas";

const SERVICE_STAGE_IMAGES: Record<string, string> = {
  "cejas-microblading": "/cejas 1.jpeg",
  "cejas-laminado": "/cejas 2.jpeg",
  "cejas-henna-brows": "/cejas 2.jpeg",
  "cejas-depilacion-sombreado-henna": "/cejas 2.jpeg",
  "pestanas-clasicas": "/pestañas.jpeg",
  "pestanas-volumen-ruso": "/pestañas 3.jpeg",
  "pestanas-efecto-rimel": "/pestañas.jpeg",
  "pestanas-lifting": "/pestañas 2.jpeg",
  "unas-acrilicas-elegantes": "/uñas 1.jpeg",
  "unas-gel-polish": "/uñas 1.jpeg",
  "unas-nail-art": "/uñas 1.jpeg",
};

const CATEGORY_TABS: readonly { id: CategoryTab; label: string }[] = [
  { id: "mirada", label: "Mirada (Cejas & Pestañas)" },
  { id: "cejas", label: "Cejas" },
  { id: "pestanas", label: "Pestañas" },
  { id: "unas", label: "Uñas (Adicional)" },
];

const formatDuration = (mins: number): string => {
  if (mins >= 60) {
    const hours = Math.floor(mins / 60);
    const remaining = mins % 60;
    return remaining > 0 ? `${hours}h ${remaining}m` : `${hours}h`;
  }
  return `${mins} min`;
};

const Services = ({ onOpenStyleAdvisor }: ServicesProps) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeTab, setActiveTab] = useState<CategoryTab>("mirada");
  const [selectedServiceId, setSelectedServiceId] = useState<string>("cejas-microblading");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 0.35"],
  });

  // Transición cromática continua al entrar desde el Hero oscuro
  const bridgeHeight = useTransform(scrollYProgress, [0, 1], ["48px", "0px"]);

  const visibleServices: CatalogItem[] = (() => {
    if (activeTab === "mirada") {
      const cejas = SERVICES_CATALOG.filter((s) => s.category === "cejas");
      const pestanas = SERVICES_CATALOG.filter((s) => s.category === "pestanas");
      return [...cejas, ...pestanas];
    }
    return SERVICES_CATALOG.filter((s) => s.category === activeTab);
  })();

  const activeService: CatalogItem =
    visibleServices.find((s) => s.id === selectedServiceId) ?? visibleServices[0];

  const activeImage =
    SERVICE_STAGE_IMAGES[activeService.id] ??
    (activeService.cronixName !== undefined ? activeService.image : "/pestañas.jpeg");

  const handleTabChange = (tab: CategoryTab) => {
    setActiveTab(tab);
    const firstInTab =
      tab === "mirada"
        ? SERVICES_CATALOG.find((s) => s.category === "cejas") ?? SERVICES_CATALOG[0]
        : SERVICES_CATALOG.find((s) => s.category === tab) ?? SERVICES_CATALOG[0];
    setSelectedServiceId(firstInTab.id);
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative bg-white text-[#120E0B] section-padding scroll-mt-20 border-b border-border"
    >
      {/* Puente visual de contraste al scrollear desde el Hero oscuro */}
      <motion.div
        aria-hidden="true"
        style={{ height: bridgeHeight }}
        className="absolute inset-x-0 top-0 bg-obsidian pointer-events-none"
      />

      <div className="container-beauty relative z-10">
        {/* Encabezado limpio de alto contraste */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-border"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary-dark">
              <span className="w-5 h-px bg-primary-dark" />
              Catálogo profesional
            </span>
            <h2 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] tracking-[-0.03em] text-[#120E0B]">
              Especialidad en mirada, con cuidado complementario en manos.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#595049] max-w-md leading-relaxed">
            Selecciona cualquier técnica para ver el resultado en el visor 3D, su duración real y tarifa base en cabina.
          </p>
        </motion.div>

        {/* Control segmentado estilo iOS */}
        <div className="py-7">
          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-[#F4F1EC] border border-border">
            {CATEGORY_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors z-10 ${
                    isSelected ? "text-white" : "text-[#595049] hover:text-[#120E0B]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="services-tab-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#120E0B] -z-10 shadow-sm"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lista interactiva + Visor 3D Sticky */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Lista de servicios */}
          <div className="lg:col-span-7 space-y-3">
            {visibleServices.map((service) => {
              const isActive = service.id === activeService.id;
              const isBookable = service.cronixName !== undefined;
              return (
                <motion.div
                  key={service.id}
                  role="article"
                  aria-label={service.name}
                  layout
                  onMouseEnter={() => setSelectedServiceId(service.id)}
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className={`rounded-2xl border p-5 sm:p-6 transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#FAF8F5] border-[#120E0B] shadow-[0_14px_34px_-12px_rgba(14,10,7,0.12)]"
                      : "bg-white border-border hover:border-[#120E0B]/30"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedServiceId(service.id)}
                    className="w-full text-left flex items-start justify-between gap-4 focus:outline-none"
                    aria-expanded={isActive}
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display font-semibold text-xl sm:text-2xl tracking-tight text-[#120E0B]">
                          {service.name}
                        </h3>
                        {isBookable && service.isPopular && (
                          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-gold/20 text-[#7D5B26]">
                            Favorito
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-[#595049] leading-relaxed max-w-xl">
                        {service.description}
                      </p>
                    </div>

                    {isBookable && (
                      <div className="text-right shrink-0 space-y-1">
                        <span className="font-display font-semibold text-2xl sm:text-3xl text-[#120E0B] tabular-nums block leading-none">
                          ${service.basePriceUSD}
                        </span>
                        <span className="inline-flex items-center justify-end gap-1 text-xs text-[#6E635B] tabular-nums">
                          <Clock className="w-3 h-3 text-primary-dark" />
                          {formatDuration(service.durationMin)}
                        </span>
                      </div>
                    )}
                  </button>

                  {isBookable ? (
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <ul className="grid sm:grid-cols-2 gap-x-5 gap-y-1.5 text-xs text-[#4C433D]">
                              {service.features.map((feat) => (
                                <li key={feat} className="flex items-start gap-2">
                                  <Check className="w-3.5 h-3.5 text-primary-dark shrink-0 mt-0.5" />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>

                            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
                              <Button
                                type="button"
                                size="sm"
                                onClick={() => openWhatsAppBooking({ serviceName: service.cronixName })}
                                className="rounded-full bg-[#120E0B] hover:bg-primary text-white shrink-0 h-9 px-5 text-xs flex items-center gap-1.5"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span>Agendar este Servicio</span>
                              </Button>
                            </motion.div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  ) : (
                    <div className="mt-4 pt-4 border-t border-border flex justify-end">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => openWhatsAppBooking({ serviceName: service.name, source: "service_inquiry" })}
                        className="rounded-full border-[#120E0B]/25 text-[#120E0B] hover:bg-[#F4F1EC] shrink-0 h-9 px-5 text-xs flex items-center gap-1.5"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Consultar precio y duración</span>
                      </Button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Visor 3D Sticky */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <Tilt3DCard intensity={8} className="rounded-3xl">
              <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden bg-obsidian border border-[#120E0B]/15 shadow-[0_28px_60px_-18px_rgba(14,10,7,0.35)]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={`${activeService.id}-${activeImage}`}
                    initial={{ opacity: 0, y: 28, scale: 0.94, rotateX: 8 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                    exit={{ opacity: 0, y: -24, scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 220, damping: 24 }}
                    className="absolute inset-0"
                  >
                    <img
                      src={activeImage}
                      alt={activeService.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E0A07] via-[#0E0A07]/20 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-x-4 bottom-4 z-30 p-4 rounded-2xl bg-[#120D09]/85 backdrop-blur-xl border border-white/15 text-white">
                  {activeService.cronixName !== undefined ? (
                    <>
                      <div className="flex items-center justify-between text-xs text-gold tabular-nums mb-1">
                        <span>{formatDuration(activeService.durationMin)} en cabina</span>
                        <span className="font-semibold">Base ${activeService.basePriceUSD}</span>
                      </div>
                      <p className="font-display font-semibold text-xl sm:text-2xl leading-tight">
                        {activeService.cronixName}
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between text-xs text-gold mb-1">
                        <span>Valoración personalizada</span>
                      </div>
                      <p className="font-display font-semibold text-xl sm:text-2xl leading-tight">
                        {activeService.name}
                      </p>
                    </>
                  )}
                </div>
              </div>
            </Tilt3DCard>

            {/* Tarjeta oscura de alto contraste hacia la Guía de Estilo */}
            <div className="p-5 rounded-2xl bg-obsidian text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
              <div className="space-y-1">
                <p className="font-display font-semibold text-base text-white">
                  ¿No estás segura de qué técnica elegir?
                </p>
                <p className="text-xs text-white/70 leading-relaxed">
                  Elegí la zona y el acabado que buscás para ver las opciones recomendadas del catálogo.
                </p>
              </div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
                <Button
                  type="button"
                  onClick={onOpenStyleAdvisor}
                  className="rounded-full bg-gold hover:bg-[#D7B986] text-[#0E0A07] font-semibold shrink-0 text-xs h-10 px-5 gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Encontrá tu estilo</span>
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
