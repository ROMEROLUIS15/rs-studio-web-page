import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Instagram, MessageCircle, Mail, MapPin, Clock, ShieldAlert } from "lucide-react";
import { BUSINESS_CONFIG } from "@/data/catalog";
import { openWhatsAppBooking } from "@/lib/whatsapp";

const Contact = () => {
  return (
    <section id="contact" className="section-padding beauty-gradient border-t border-border/50">
      <div className="container-beauty">

        {/* Header */}
        <div className="text-center mb-16 slide-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 text-xs font-semibold uppercase tracking-wider text-primary mb-3">
            Visítanos
          </div>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Ubicación & Reservas
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-primary-dark mx-auto mb-6 rounded-full" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Estamos ubicados en el corazón de Mérida. Para asegurar una atención personalizada y sin esperas, atendemos exclusivamente previa cita.
          </p>
        </div>

        {/* 3 Main Quick Contact Channels */}
        <div className="grid md:grid-cols-3 gap-6 mb-16 slide-up">
          {/* WhatsApp Card */}
          <Card className="card-elegant rounded-2xl p-7 text-center hover:-translate-y-1 transition-all">
            <div className="w-14 h-14 mx-auto mb-4 bg-emerald-500/10 text-emerald-600 rounded-full flex items-center justify-center">
              <MessageCircle className="w-7 h-7" />
            </div>
            <h3 className="font-playfair text-xl font-bold text-foreground mb-1">
              WhatsApp Directo
            </h3>
            <p className="text-xs text-muted-foreground mb-4">
              Atención inmediata y consulta de fechas
            </p>
            <p className="font-semibold text-foreground text-sm mb-5">
              +58 424 709 3000
            </p>
            <Button
              onClick={() => openWhatsAppBooking({ source: "direct" })}
              className="w-full btn-beauty text-xs py-2"
            >
              Abrir WhatsApp
            </Button>
          </Card>

          {/* Instagram Card */}
          <Card className="card-elegant rounded-2xl p-7 text-center hover:-translate-y-1 transition-all">
            <div className="w-14 h-14 mx-auto mb-4 bg-pink-500/10 text-pink-600 rounded-full flex items-center justify-center">
              <Instagram className="w-7 h-7" />
            </div>
            <h3 className="font-playfair text-xl font-bold text-foreground mb-1">
              Instagram Oficial
            </h3>
            <p className="text-xs text-muted-foreground mb-4">
              Trabajos diarios, historias y novedades
            </p>
            <p className="font-semibold text-foreground text-sm mb-5">
              {BUSINESS_CONFIG.instagram}
            </p>
            <a
              href={BUSINESS_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full"
            >
              <Button variant="outline" className="w-full rounded-full border-primary/40 text-primary text-xs py-2">
                Seguir en Instagram
              </Button>
            </a>
          </Card>

          {/* Location & Hours Card */}
          <Card className="card-elegant rounded-2xl p-7 text-center hover:-translate-y-1 transition-all">
            <div className="w-14 h-14 mx-auto mb-4 bg-primary/10 text-primary rounded-full flex items-center justify-center">
              <Clock className="w-7 h-7" />
            </div>
            <h3 className="font-playfair text-xl font-bold text-foreground mb-1">
              Horario de Atención
            </h3>
            <p className="text-xs text-muted-foreground mb-4">
              Puntualidad en cada turno asignado
            </p>
            <div className="text-xs text-foreground/90 space-y-1 mb-5">
              <p>Lun - Vie: {BUSINESS_CONFIG.hours.weekdays}</p>
              <p>Sábados: {BUSINESS_CONFIG.hours.saturday}</p>
              <p className="text-muted-foreground">Domingos: {BUSINESS_CONFIG.hours.sunday}</p>
            </div>
            <Button
              onClick={() => openWhatsAppBooking({ source: "direct" })}
              variant="outline"
              className="w-full rounded-full border-border text-foreground text-xs py-2"
            >
              Pedir Turno
            </Button>
          </Card>
        </div>

        {/* Location & Map Section */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch slide-up">

          {/* Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="card-elegant rounded-3xl p-8 space-y-6 h-full flex flex-col justify-between">
              <div>
                <h3 className="font-playfair text-2xl font-bold text-foreground mb-4">
                  Cómo llegar al estudio
                </h3>
                <div className="space-y-4 text-sm text-muted-foreground">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-foreground block">Dirección:</strong>
                      <span>{BUSINESS_CONFIG.address}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-foreground block">Correo electrónico:</strong>
                      <span>{BUSINESS_CONFIG.email}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Booking Notice */}
              <div className="p-4 rounded-2xl bg-primary/5 border border-primary/15 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <strong className="text-foreground font-semibold">Política de Citas:</strong> Para respetar el tiempo de cada clienta, te recomendamos reservar con al menos 24 horas de antelación.
                </p>
              </div>

              <Button
                onClick={() => window.open("https://maps.google.com/?q=Calle+21+con+Av+3+Independencia+Merida", "_blank")}
                variant="outline"
                className="w-full rounded-full border-primary/40 text-primary"
              >
                Abrir en Google Maps
              </Button>
            </div>
          </div>

          {/* Embedded Interactive Map */}
          <div className="lg:col-span-7">
            <div className="card-elegant rounded-3xl overflow-hidden h-[360px] lg:h-full min-h-[360px] relative border-border/80">
              <iframe
                title="Ubicación R.S Studio's Mérida"
                src="https://maps.google.com/maps?q=Calle%2021%20con%20Av%203%20Independencia%20M%C3%A9rida%20Venezuela&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
