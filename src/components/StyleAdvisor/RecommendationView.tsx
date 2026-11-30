import { useState } from "react";
import type { AdvisorService, StyleAnalysisResponse } from "@/lib/style-advisor";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, MessageCircle, Clock, Check, ArrowLeft } from "lucide-react";
import { openWhatsAppBooking } from "@/lib/whatsapp";

interface RecommendationViewProps {
  result: StyleAnalysisResponse;
  onReset: () => void;
  onClose: () => void;
}

export const RecommendationView = ({ result, onReset, onClose }: RecommendationViewProps) => {
  const [selectedService, setSelectedService] = useState(result.recommendedService);

  const handleBook = (service: AdvisorService) => {
    onClose();
    openWhatsAppBooking({
      serviceName: service.cronixName,
      source: "style_advisor",
      referenceId: result.referenceId,
    });
  };

  if (result.status === "rejected") {
    return (
      <div className="space-y-3">
        <p role="alert">No pudimos usar esta referencia. Probá con otra foto.</p>
        <Button type="button" variant="outline" onClick={onReset}>Elegir otra foto</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border">
        <div>
          <div className="flex items-center gap-2">
            <Badge className="bg-primary/10 text-primary border-primary/20 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 mr-1" />
              <span>Resultado de demostración</span>
            </Badge>
          </div>
          <h3 className="font-playfair text-xl sm:text-2xl font-bold text-foreground mt-1">
            {result.detectedStyle}
          </h3>
        </div>

        <button
          onClick={onReset}
          className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Elegir otra foto</span>
        </button>
      </div>

      {/* Main Recommended Service Card */}
      <div className="p-5 sm:p-6 rounded-3xl bg-primary/5 border border-primary/20 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Servicio Sugerido del Catálogo
            </span>
            <h4 className="font-playfair text-xl font-bold text-foreground">
              {selectedService.name}
            </h4>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-xs text-muted-foreground bg-background px-3 py-1.5 rounded-full border border-border">
              <Clock className="w-3.5 h-3.5 text-primary" />
              <span>{selectedService.durationMin} min de ejemplo</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-muted-foreground block -mb-1">Precio de ejemplo</span>
              <span className="font-playfair text-xl font-bold text-foreground">
                ${selectedService.basePriceUsd}
              </span>
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          Esta sugerencia de ejemplo se basa en el efecto que elegiste.
        </p>

        {/* Feature bullets */}
        <ul className="grid sm:grid-cols-2 gap-2 text-xs text-muted-foreground pt-2">
          {selectedService.features.slice(0, 4).map((f, i) => (
            <li key={i} className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-primary flex-shrink-0" />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        {/* Action Button */}
        <Button
          onClick={() => handleBook(selectedService)}
          className="w-full btn-beauty py-3.5 text-sm flex items-center justify-center gap-2 mt-2"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Agendar este look con Cronix (#{result.referenceId})</span>
        </Button>
      </div>

      {/* Alternative Options Disambiguation */}
      {result.alternativeServices && result.alternativeServices.length > 0 && (
        <div className="space-y-3 pt-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block">
            Opciones alternativas que también encajan:
          </label>
          <div className="grid sm:grid-cols-2 gap-3">
            {result.alternativeServices.map((alt) => (
              <button
                key={alt.id}
                type="button"
                onClick={() => setSelectedService(alt)}
                aria-pressed={selectedService.id === alt.id}
                className={`p-3.5 rounded-2xl border cursor-pointer transition-all text-left ${
                  selectedService.id === alt.id
                    ? "bg-primary/10 border-primary shadow-sm"
                    : "bg-card border-border hover:bg-muted"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <h5 className="font-semibold text-xs text-foreground">{alt.name}</h5>
                  <span className="font-bold text-xs text-primary">${alt.basePriceUsd}</span>
                </div>
                <p className="text-[11px] text-muted-foreground line-clamp-2">
                  {alt.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Real Similar Works from Salon Gallery */}
      {result.matchedGalleryImages && result.matchedGalleryImages.length > 0 && (
        <div className="space-y-3 pt-3 border-t border-border">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block">
            Trabajos de ejemplo del salón
          </label>
          <div className="grid grid-cols-2 gap-3">
            {result.matchedGalleryImages.map((img, idx) => (
              <div key={idx} className="rounded-2xl overflow-hidden border border-border bg-muted">
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-28 object-cover hover:scale-105 transition-transform"
                />
                <div className="p-2 bg-card text-[11px] text-muted-foreground truncate">
                  {img.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
