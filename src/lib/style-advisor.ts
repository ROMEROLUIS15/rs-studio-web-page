import type { ServiceItem } from "../data/catalog";

export type StyleGoal = "natural" | "dramatico" | "diario" | "evento";

type Category = ServiceItem["category"];
type GalleryImage = { url: string; title: string };

export type AdvisorService = Omit<ServiceItem, "basePriceUSD" | "isPopular"> & {
  basePriceUsd: number;
};

export interface StyleAnalysisResponse {
  mode: "demo";
  status: "success" | "ambiguous" | "rejected";
  confidence: number;
  detectedStyle: string;
  category: Category;
  recommendedService: AdvisorService;
  alternativeServices: AdvisorService[];
  reasoning: string;
  prepTips: string;
  referenceId: string;
  matchedGalleryImages: GalleryImage[];
}

interface AnalyzeStylePayload {
  imageBase64: string;
  userGoal?: StyleGoal;
}

export class AdvisorRequestError extends Error {}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isCategory(value: unknown): value is Category {
  return value === "pestanas" || value === "cejas" || value === "unas";
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item: unknown) => typeof item === "string");
}

function isLocalAsset(value: unknown): value is string {
  return (
    typeof value === "string" && value.startsWith("/") && value.length > 1 &&
    !value.startsWith("//") && !value.includes("\\") &&
    !Array.from(value).some((character) => character.charCodeAt(0) < 32 || character.charCodeAt(0) === 127)
  );
}

function isService(value: unknown): value is AdvisorService {
  return (
    isRecord(value) &&
    typeof value.id === "string" && value.id.length > 0 &&
    typeof value.name === "string" && value.name.length > 0 &&
    isCategory(value.category) &&
    typeof value.cronixName === "string" && value.cronixName.length > 0 &&
    typeof value.description === "string" &&
    typeof value.basePriceUsd === "number" && Number.isFinite(value.basePriceUsd) && value.basePriceUsd >= 0 &&
    typeof value.durationMin === "number" && Number.isSafeInteger(value.durationMin) && value.durationMin > 0 &&
    isStringArray(value.features) &&
    isLocalAsset(value.image) &&
    isStringArray(value.tags)
  );
}

function isGalleryImage(value: unknown): value is GalleryImage {
  return isRecord(value) && isLocalAsset(value.url) && typeof value.title === "string";
}

function isStyleAnalysisResponse(value: unknown): value is StyleAnalysisResponse {
  return (
    isRecord(value) && value.mode === "demo" &&
    (value.status === "success" || value.status === "ambiguous" || value.status === "rejected") &&
    typeof value.confidence === "number" && value.confidence >= 0 && value.confidence <= 1 &&
    typeof value.detectedStyle === "string" &&
    isCategory(value.category) &&
    isService(value.recommendedService) &&
    Array.isArray(value.alternativeServices) && value.alternativeServices.every(isService) &&
    typeof value.reasoning === "string" &&
    typeof value.prepTips === "string" &&
    typeof value.referenceId === "string" && /^[a-z0-9_-]{1,100}$/i.test(value.referenceId) &&
    Array.isArray(value.matchedGalleryImages) && value.matchedGalleryImages.every(isGalleryImage)
  );
}

export async function analyzeStyle(
  payload: AnalyzeStylePayload,
  idempotencyKey: string,
  signal?: AbortSignal,
): Promise<StyleAnalysisResponse> {
  const timeout = AbortSignal.timeout(10_000);
  const response = await fetch("/api/analyze-style", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Idempotency-Key": idempotencyKey },
    body: JSON.stringify(payload),
    redirect: "error",
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  });

  if (!response.ok) {
    if (response.status === 409 && response.headers.has("Retry-After")) {
      throw new AdvisorRequestError("El envío anterior sigue en curso. Esperá unos segundos y reintentá.");
    }
    if (response.status === 400 || response.status === 413 || response.status === 422) {
      throw new AdvisorRequestError("Revisá la foto. Usá una imagen JPG, PNG o WebP de hasta 4 MB.");
    }
    throw new AdvisorRequestError("No se pudo consultar el asesor.");
  }

  const data: unknown = await response.json();
  if (!isStyleAnalysisResponse(data)) {
    throw new AdvisorRequestError("El asesor devolvió un resultado que no se pudo validar.");
  }
  return data;
}
