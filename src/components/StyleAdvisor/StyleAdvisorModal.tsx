import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Sparkles } from "lucide-react";
import { ImageUploader } from "./ImageUploader";
import { RecommendationView } from "./RecommendationView";
import { AdvisorRequestError, analyzeStyle, type StyleAnalysisResponse, type StyleGoal } from "@/lib/style-advisor";
import { openWhatsAppBooking } from "@/lib/whatsapp";

interface StyleAdvisorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const StyleAdvisorModal = ({ open, onOpenChange }: StyleAdvisorModalProps) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<StyleAnalysisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const request = useRef<AbortController | null>(null);
  const idempotencyKey = useRef<string | null>(null);

  useEffect(() => () => request.current?.abort(), []);

  const handleInputChange = () => {
    idempotencyKey.current = null;
    setError(null);
  };

  const handleAnalyze = async (base64Image: string, goal: StyleGoal) => {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setLoading(true);
    setError(null);
    try {
      idempotencyKey.current ??= crypto.randomUUID();
      const data = await analyzeStyle(
        { imageBase64: base64Image, userGoal: goal },
        idempotencyKey.current,
        controller.signal,
      );
      if (!controller.signal.aborted) setResult(data);
    } catch (err) {
      if (!controller.signal.aborted) {
        setError(err instanceof AdvisorRequestError ? err.message : "No se pudo consultar el asesor.");
      }
    } finally {
      if (request.current === controller) {
        request.current = null;
        setLoading(false);
      }
    }
  };

  const handleReset = () => {
    request.current?.abort();
    request.current = null;
    setLoading(false);
    setResult(null);
    handleInputChange();
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) handleReset();
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-2xl h-[90dvh] sm:h-auto max-h-[90dvh] grid-rows-[auto_minmax(0,1fr)] overflow-hidden p-6 sm:p-8 rounded-3xl bg-card border-border">
        <DialogHeader className="mb-4">
          <div className="flex items-center gap-2 text-primary font-medium text-xs mb-1">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span className="uppercase tracking-widest font-semibold">Asesor visual · Demostración</span>
          </div>
          <DialogTitle className="font-playfair text-2xl sm:text-3xl font-bold text-foreground">
            Encontrá tu Estilo Ideal
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-xs sm:text-sm">
            Subí una foto de inspiración y elegí el efecto que buscás. Esta demostración te orienta por objetivo.
          </DialogDescription>
        </DialogHeader>

        <div key={result ? "recommendation" : "upload"} className="min-w-0 overflow-y-auto overscroll-contain">
          {result ? (
            <RecommendationView
              result={result}
              onReset={handleReset}
              onClose={() => handleOpenChange(false)}
            />
          ) : (
            <div className="space-y-3" aria-busy={loading}>
              {error && (
                <div className="space-y-2 rounded-xl border border-destructive/30 p-3 text-sm">
                  <p role="alert">{error}</p>
                  <Button type="button" variant="outline" size="sm" onClick={() => openWhatsAppBooking()}>
                    Agendar por WhatsApp
                  </Button>
                </div>
              )}
              <ImageUploader onAnalyze={handleAnalyze} onInputChange={handleInputChange} isLoading={loading} />
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default StyleAdvisorModal;
