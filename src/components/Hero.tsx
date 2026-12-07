import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { MessageCircle, Sparkles, ChevronLeft, ChevronRight, Pause, Play, ArrowUpRight } from "lucide-react";
import { openWhatsAppBooking } from "@/lib/whatsapp";
import Tilt3DCard from "@/components/Tilt3DCard";

interface HeroProps {
  onOpenStyleAdvisor: () => void;
}

interface ShowcaseLook {
  id: string;
  shortLabel: string;
  title: string;
  service: string;
  meta: string;
  image: string;
  cronixName: string;
}

const HERO_LOOKS: ShowcaseLook[] = [
  {
    id: "microblading",
    shortLabel: "Microblading",
    title: "Microblading de Cejas",
    service: "Trazos hiperrealistas según visagismo facial",
    meta: "150 min · $60",
    image: "/cejas 1.jpeg",
    cronixName: "Microblading",
  },
  {
    id: "volumen",
    shortLabel: "Volumen Ruso",
    title: "Extensiones Volumen Ruso",
    service: "Abanicos 3D–6D ultraligeros de alta retención",
    meta: "120 min · $30",
    image: "/pestañas 3.jpeg",
    cronixName: "Volumen Ruso",
  },
  {
    id: "laminado",
    shortLabel: "Laminado",
    title: "Laminado orgánico + Tinte",
    service: "Fijación ordenada para cejas visualmente densas",
    meta: "60 min · $20",
    image: "/cejas 2.jpeg",
    cronixName: "Laminado de Cejas",
  },
  {
    id: "lifting",
    shortLabel: "Lifting",
    title: "Lifting + Keratina y Tinte",
    service: "Elevación natural sobre tu propia pestaña",
    meta: "60 min · $18",
    image: "/pestañas 2.jpeg",
    cronixName: "Lifting de Pestañas",
  },
];

const Hero = ({ onOpenStyleAdvisor }: HeroProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeLook = HERO_LOOKS[activeIndex];
  const nextIndex = (activeIndex + 1) % HERO_LOOKS.length;
  const thirdIndex = (activeIndex + 2) % HERO_LOOKS.length;
  const nextLook = HERO_LOOKS[nextIndex];
  const thirdLook = HERO_LOOKS[thirdIndex];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % HERO_LOOKS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      className="relative overflow-hidden bg-obsidian text-white pt-10 pb-16 sm:pt-14 sm:pb-24 -mt-[4.25rem]"
      style={{ paddingTop: "6.5rem" }}
    >
      {/* Fondo moderno de alta profundidad */}
      <div
        aria-hidden="true"
        className="absolute inset-0 modern-grid-bg opacity-60 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-[680px] h-[520px] rounded-full bg-gold/15 blur-[130px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 -left-24 w-[460px] h-[360px] rounded-full bg-gold/10 blur-[110px] pointer-events-none"
      />

      <div className="container-beauty px-6 lg:px-10 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Columna izquierda: Tipografía geométrica moderna + 2 recorridos */}
          <div className="lg:col-span-6 space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 22, delay: 0.08 }}
              className="font-display font-semibold text-[2.6rem] sm:text-6xl lg:text-[4.25rem] leading-[1.03] tracking-[-0.035em] text-white"
            >
              Miradas diseñadas con precisión para tu rostro.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="text-base sm:text-lg text-white/70 leading-relaxed max-w-xl"
            >
              Microblading, pelo a pelo, extensiones de pestañas y diseño de cejas en sesiones privadas 1 a 1 con Estefani.
            </motion.p>

            {/* Dos recorridos principales */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="flex flex-col sm:flex-row gap-3.5 pt-1"
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                <Button
                  onClick={() => openWhatsAppBooking({ source: "direct" })}
                  size="lg"
                  className="btn-beauty w-full sm:w-auto text-sm sm:text-base h-12 px-7 flex items-center justify-center gap-2.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Agendar por WhatsApp</span>
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                <Button
                  onClick={onOpenStyleAdvisor}
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto rounded-full bg-white/[0.08] hover:bg-white/[0.15] border-white/20 text-white hover:text-white backdrop-blur-md text-sm sm:text-base h-12 px-6 flex items-center justify-center gap-2.5"
                >
                  <Sparkles className="w-4 h-4 text-gold" />
                  <span>Encontrá tu estilo</span>
                </Button>
              </motion.div>
            </motion.div>

            {/* Selector tipo iOS para manipular el mazo 3D */}
            <div className="pt-6 border-t border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-white/60">
                  Explora trabajos reales en el visor 3D
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex - 1 + HERO_LOOKS.length) % HERO_LOOKS.length)}
                    className="p-1.5 rounded-full bg-white/[0.06] border border-white/15 hover:border-gold/60 text-white/80 hover:text-white transition-colors"
                    aria-label="Look anterior"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    className="p-1.5 rounded-full bg-white/[0.06] border border-white/15 hover:border-gold/60 text-white/80 hover:text-white transition-colors"
                    aria-label={paused ? "Reanudar visor" : "Pausar visor"}
                  >
                    {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(nextIndex)}
                    className="p-1.5 rounded-full bg-white/[0.06] border border-white/15 hover:border-gold/60 text-white/80 hover:text-white transition-colors"
                    aria-label="Siguiente look"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {HERO_LOOKS.map((look, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={look.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`relative text-left px-3 py-2.5 rounded-2xl border transition-colors flex items-center gap-3 overflow-hidden ${
                        isCurrent
                          ? "border-gold/60 text-white"
                          : "border-white/10 bg-white/[0.03] hover:bg-white/[0.07] text-white/65"
                      }`}
                    >
                      {isCurrent && (
                        <motion.span
                          layoutId="hero-look-pill"
                          transition={{ type: "spring", stiffness: 320, damping: 28 }}
                          className="absolute inset-0 bg-white/[0.1] -z-10"
                        />
                      )}
                      <img
                        src={look.image}
                        alt=""
                        aria-hidden="true"
                        className="w-9 h-9 rounded-xl object-cover shrink-0 border border-white/15"
                      />
                      <div className="min-w-0">
                        <span className="text-[11px] font-medium text-gold block tabular-nums leading-none mb-1">
                          {look.meta}
                        </span>
                        <span className="text-xs font-semibold block truncate">
                          {look.shortLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Columna derecha: Mazo interactivo 3D con entrada y salida */}
          <div className="lg:col-span-6">
            <div
              className="relative max-w-[430px] mx-auto lg:ml-auto py-4"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              {/* Tarjetas traseras en profundidad 3D */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-4 rounded-3xl overflow-hidden border border-white/10 bg-[#1B140E] opacity-40 scale-[0.90] -rotate-6 -translate-x-5 translate-y-3 pointer-events-none"
              >
                <img
                  src={thirdLook.image}
                  alt=""
                  className="w-full h-full object-cover blur-[1px] opacity-60"
                />
              </div>

              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-4 rounded-3xl overflow-hidden border border-gold/25 bg-[#1B140E] opacity-70 scale-[0.95] rotate-3 translate-x-4 translate-y-2 pointer-events-none shadow-2xl"
              >
                <img
                  src={nextLook.image}
                  alt=""
                  className="w-full h-full object-cover opacity-75"
                />
              </div>

              {/* Tarjeta principal interactiva 3D */}
              <Tilt3DCard intensity={9} className="rounded-3xl">
                <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden border border-white/20 bg-[#19120C] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.8)]">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={activeLook.id}
                      initial={{ opacity: 0, x: 56, scale: 0.93, rotateY: 14 }}
                      animate={{ opacity: 1, x: 0, scale: 1, rotateY: 0 }}
                      exit={{ opacity: 0, x: -56, scale: 0.9, rotateY: -14 }}
                      transition={{ type: "spring", stiffness: 210, damping: 24 }}
                      className="absolute inset-0"
                    >
                      <img
                        src={activeLook.image}
                        alt={activeLook.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0E0A07] via-[#0E0A07]/25 to-transparent" />
                    </motion.div>
                  </AnimatePresence>

                  {/* Top floating chip inside 3D card */}
                  <a
                    href="#about"
                    className="absolute top-4 right-4 z-30 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-xs font-medium text-white hover:border-gold/60 transition-colors"
                  >
                    <span>Por Estefani</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-gold" />
                  </a>

                  {/* Bottom iOS Glass Dock */}
                  <div className="absolute inset-x-4 bottom-4 z-30 p-4 rounded-2xl bg-[#120D09]/80 backdrop-blur-xl border border-white/15 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-[11px] font-medium text-gold tabular-nums block">
                        {activeLook.meta}
                      </span>
                      <h2 className="font-display font-semibold text-lg sm:text-xl text-white truncate">
                        {activeLook.title}
                      </h2>
                      <p className="text-xs text-white/70 truncate">
                        {activeLook.service}
                      </p>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => openWhatsAppBooking({ serviceName: activeLook.cronixName })}
                      className="shrink-0 px-4 py-2 rounded-full bg-gold hover:bg-[#D7B986] text-[#0E0A07] text-xs font-semibold transition-colors"
                    >
                      Reservar
                    </motion.button>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
