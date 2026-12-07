import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Instagram, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { BUSINESS_CONFIG } from "@/data/catalog";
import { openWhatsAppBooking } from "@/lib/whatsapp";

const Contact = () => {
  return (
    <section id="contact" className="section-padding scroll-mt-20 bg-[#F8F6F2] text-[#120E0B] border-b border-border">
      <div className="container-beauty">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-border mb-10"
        >
          <div className="space-y-3 max-w-xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary-dark">
              <span className="w-5 h-px bg-primary-dark" />
              Ubicación y reservas
            </span>
            <h2 className="font-display font-semibold text-4xl sm:text-5xl leading-[1.06] tracking-[-0.03em] text-[#120E0B]">
              Encuéntranos en el centro de Mérida.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#595049] max-w-md leading-relaxed">
            Atención exclusivamente previa cita para dedicarte la cabina sin interrupciones ni esperas.
          </p>
        </motion.div>

        {/* Tarjetas modernas de contacto */}
        <div className="grid md:grid-cols-3 gap-5 mb-10">
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="p-6 rounded-3xl bg-white border border-border flex flex-col justify-between gap-5 shadow-sm"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-2xl bg-obsidian text-gold flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-[#6E635B] block pt-1">
                WhatsApp · Cronix
              </span>
              <h3 className="font-display font-semibold text-2xl text-[#120E0B] tabular-nums">
                +58 424 709 3000
              </h3>
              <p className="text-xs text-[#595049] leading-relaxed">
                Disponibilidad y confirmación inmediata de cita.
              </p>
            </div>
            <Button
              type="button"
              onClick={() => openWhatsAppBooking({ source: "direct" })}
              className="btn-beauty w-fit h-10 px-6 text-xs"
            >
              Abrir WhatsApp
            </Button>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="p-6 rounded-3xl bg-white border border-border flex flex-col justify-between gap-5 shadow-sm"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-2xl bg-obsidian text-gold flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-[#6E635B] block pt-1">
                Horario de cabina
              </span>
              <h3 className="font-display font-semibold text-2xl text-[#120E0B]">
                Lunes a Sábado
              </h3>
              <div className="text-xs text-[#595049] space-y-1 tabular-nums">
                <p>Lun – Vie: {BUSINESS_CONFIG.hours.weekdays}</p>
                <p>Sábados: {BUSINESS_CONFIG.hours.saturday}</p>
                <p>Domingos: {BUSINESS_CONFIG.hours.sunday}</p>
              </div>
            </div>
            <p className="text-xs font-medium text-[#120E0B]">
              Reserva con 24h de antelación.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="p-6 rounded-3xl bg-white border border-border flex flex-col justify-between gap-5 shadow-sm"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-2xl bg-obsidian text-gold flex items-center justify-center">
                <Instagram className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-[#6E635B] block pt-1">
                Instagram oficial
              </span>
              <h3 className="font-display font-semibold text-2xl text-[#120E0B]">
                {BUSINESS_CONFIG.instagram}
              </h3>
              <p className="text-xs text-[#595049] leading-relaxed">
                Trabajos recién realizados e historias diarias de estudio.
              </p>
            </div>
            <a
              href={BUSINESS_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit"
            >
              <Button variant="outline" className="rounded-full border-[#120E0B]/25 hover:border-[#120E0B] text-[#120E0B] h-10 px-6 text-xs">
                Seguir en Instagram
              </Button>
            </a>
          </motion.div>
        </div>

        {/* Dirección + Mapa */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 p-7 sm:p-8 rounded-3xl bg-obsidian text-white flex flex-col justify-between gap-6 shadow-xl">
            <div className="space-y-5">
              <h3 className="font-display font-semibold text-3xl text-white">
                Cómo llegar al estudio
              </h3>
              <div className="space-y-4 text-sm text-white/75">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-white block">Dirección</span>
                    <span>{BUSINESS_CONFIG.address}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-gold shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-white block">Correo</span>
                    <span>{BUSINESS_CONFIG.email}</span>
                  </div>
                </div>
              </div>
            </div>

            <Button
              type="button"
              onClick={() => window.open("https://maps.google.com/?q=Calle+21+con+Av+3+Independencia+Merida", "_blank")}
              className="btn-beauty w-full"
            >
              Abrir en Google Maps
            </Button>
          </div>

          <div className="lg:col-span-7 rounded-3xl overflow-hidden min-h-[340px] lg:min-h-[380px] border border-border bg-white shadow-sm">
            <iframe
              title="Ubicación R.S Studio's Mérida"
              src="https://maps.google.com/maps?q=Calle%2021%20con%20Av%203%20Independencia%20M%C3%A9rida%20Venezuela&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 min-h-[340px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
