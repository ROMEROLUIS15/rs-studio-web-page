import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Sparkles, MessageCircle, Menu, X } from "lucide-react";
import { openWhatsAppBooking } from "@/lib/whatsapp";

interface NavbarProps {
  onOpenStyleAdvisor: () => void;
}

const NAV_LINKS = [
  { id: "services", label: "Servicios" },
  { id: "about", label: "Estefani" },
  { id: "gallery", label: "Galería" },
  { id: "contact", label: "Ubicación" },
] as const;

const Navbar = ({ onOpenStyleAdvisor }: NavbarProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full px-4 sm:px-6 pt-3 pb-1 pointer-events-none">
      <div className="max-w-6xl mx-auto pointer-events-auto">
        <div className="h-14 sm:h-16 px-4 sm:px-5 rounded-full bg-[#120D09]/85 backdrop-blur-xl border border-white/15 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.45)] flex items-center justify-between text-white">
          {/* Brand */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border border-gold/50 bg-white shrink-0 transition-transform duration-300 group-hover:scale-105">
              <img
                src="/lovable-uploads/007a4d32-a475-48e1-9871-4470f129c7f9.png"
                alt="R.S Studio's"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="leading-none">
              <span className="font-display font-semibold text-base sm:text-lg tracking-tight text-white block">
                R.S Studio&apos;s
              </span>
              <span className="text-[10px] text-gold font-medium tracking-wide block mt-0.5">
                Mérida · Estética de Mirada
              </span>
            </div>
          </button>

          {/* Desktop Nav Links with Motion Pill */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Navegación principal"
            onMouseLeave={() => setHoveredNav(null)}
          >
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setHoveredNav(item.id)}
                onClick={() => scrollTo(item.id)}
                className="relative px-3.5 py-1.5 text-xs sm:text-sm font-medium text-white/75 hover:text-white transition-colors rounded-full"
              >
                {hoveredNav === item.id && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-white/10 -z-10"
                  />
                )}
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden sm:flex items-center gap-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpenStyleAdvisor}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-white/90 hover:text-white bg-white/10 hover:bg-white/15 border border-white/15 inline-flex items-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>Encontrá tu estilo</span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => openWhatsAppBooking({ source: "direct" })}
              className="px-4 py-1.5 rounded-full text-xs font-semibold bg-gold hover:bg-[#D7B986] text-[#0E0A07] inline-flex items-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Agendar</span>
            </motion.button>
          </div>

          {/* Mobile Controls */}
          <div className="flex sm:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenStyleAdvisor}
              className="p-2 rounded-full bg-white/10 text-gold"
              title="Encontrá tu estilo"
              aria-label="Encontrá tu estilo"
            >
              <Sparkles className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-full text-white hover:bg-white/10 transition-colors"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Glass Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="sm:hidden mt-2 rounded-3xl bg-[#120D09]/95 backdrop-blur-xl border border-white/15 p-5 space-y-3 text-white shadow-2xl"
            >
              <div className="flex flex-col divide-y divide-white/10">
                {NAV_LINKS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className="text-left py-3 text-sm font-medium text-white/85 hover:text-gold transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="pt-2 flex flex-col gap-2.5">
                <Button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenStyleAdvisor();
                  }}
                  variant="outline"
                  className="w-full rounded-full bg-white/10 border-white/20 text-white hover:bg-white/20 gap-2 justify-center"
                >
                  <Sparkles className="w-4 h-4 text-gold" />
                  <span>Encontrá tu estilo</span>
                </Button>
                <Button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openWhatsAppBooking({ source: "direct" });
                  }}
                  className="w-full btn-beauty gap-2 justify-center"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Agendar por WhatsApp</span>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
