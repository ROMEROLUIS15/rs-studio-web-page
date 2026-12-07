import { getServiceById } from "../data/catalog.ts";

export const GUIDED_STYLE_CATEGORIES = {
  pestanas: {
    label: "Pestañas",
    finishes: [
      { id: "natural", label: "Realce natural", serviceIds: ["pestanas-clasicas", "pestanas-lifting"] },
      { id: "rimel", label: "Definición tipo rímel", serviceIds: ["pestanas-efecto-rimel"] },
      { id: "volumen", label: "Volumen marcado", serviceIds: ["pestanas-volumen-ruso"] },
    ],
  },
  cejas: {
    label: "Cejas",
    finishes: [
      { id: "peinado", label: "Vello peinado", serviceIds: ["cejas-laminado"] },
      { id: "sombreado", label: "Efecto sombreado", serviceIds: ["cejas-henna-brows", "cejas-depilacion-sombreado-henna"] },
      { id: "trazos", label: "Micropigmentación definida", serviceIds: ["cejas-microblading"] },
    ],
  },
} as const;

export type GuidedCategory = keyof typeof GUIDED_STYLE_CATEGORIES;
export type GuidedFinish = (typeof GUIDED_STYLE_CATEGORIES)[GuidedCategory]["finishes"][number]["id"];

export function getGuidedSuggestions(category: GuidedCategory, finish: GuidedFinish) {
  const selection = GUIDED_STYLE_CATEGORIES[category].finishes.find((option) => option.id === finish);
  return (selection?.serviceIds ?? []).flatMap((id) => {
    const service = getServiceById(id);
    return service?.category === category ? [service] : [];
  });
}
