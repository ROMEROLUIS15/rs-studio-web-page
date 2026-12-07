import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  getGuidedSuggestions,
  GUIDED_STYLE_CATEGORIES,
  type GuidedCategory,
  type GuidedFinish,
} from "@/lib/style-selector";
import { openWhatsAppBooking } from "@/lib/whatsapp";

const categories = ["pestanas", "cejas"] as const satisfies readonly GuidedCategory[];

export function GuidedStyleSelector() {
  const [category, setCategory] = useState<GuidedCategory | null>(null);
  const [finish, setFinish] = useState<GuidedFinish | null>(null);
  const suggestions = category && finish ? getGuidedSuggestions(category, finish) : [];

  return (
    <div className="space-y-5 pb-4">
      <fieldset>
        <legend className="mb-2 font-playfair text-lg text-foreground">¿Qué querés realzar?</legend>
        <div className="flex flex-wrap gap-2">
          {categories.map((option) => (
            <Button
              key={option}
              type="button"
              variant={category === option ? "default" : "outline"}
              aria-pressed={category === option}
              onClick={() => {
                if (category === option) return;
                setCategory(option);
                setFinish(null);
              }}
              className="min-h-11"
            >
              {GUIDED_STYLE_CATEGORIES[option].label}
            </Button>
          ))}
        </div>
      </fieldset>

      {category && (
        <fieldset>
          <legend className="mb-2 font-playfair text-lg text-foreground">¿Qué acabado buscás?</legend>
          <div className="flex flex-wrap gap-2">
            {GUIDED_STYLE_CATEGORIES[category].finishes.map((option) => (
              <Button
                key={option.id}
                type="button"
                variant={finish === option.id ? "default" : "outline"}
                aria-pressed={finish === option.id}
                onClick={() => setFinish(option.id)}
                className="min-h-11"
              >
                {option.label}
              </Button>
            ))}
          </div>
        </fieldset>
      )}

      <div aria-live="polite">
        {suggestions.length > 0 && (
          <ul aria-label="Servicios sugeridos" className="divide-y divide-border border-t border-border">
            {suggestions.map((service) => (
              <li key={service.id} className="space-y-2 py-4">
                <h3 className="font-playfair text-lg font-semibold text-foreground">{service.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => openWhatsAppBooking(service.cronixName
                    ? { serviceName: service.cronixName }
                    : { serviceName: service.name, source: "service_inquiry" })}
                  className="min-h-11 w-full whitespace-normal sm:w-auto"
                >
                  {service.cronixName ? "Agendar" : "Consultar"} {service.name} por WhatsApp
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
