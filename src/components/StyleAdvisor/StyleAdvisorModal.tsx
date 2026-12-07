import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Sparkles } from "lucide-react";
import { GuidedStyleSelector } from "./GuidedStyleSelector";

interface StyleAdvisorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const StyleAdvisorModal = ({ open, onOpenChange }: StyleAdvisorModalProps) => {
  const [sessionKey, setSessionKey] = useState(0);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setSessionKey((prev) => prev + 1);
    }
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-2xl h-[90dvh] sm:h-auto max-h-[90dvh] grid-rows-[auto_minmax(0,1fr)] overflow-hidden p-6 sm:p-8 rounded-3xl bg-card border-border">
        <DialogHeader className="mb-4">
          <div className="flex items-center gap-2 text-primary font-medium text-xs mb-1">
            <Sparkles className="w-4 h-4" />
            <span className="uppercase tracking-widest font-semibold">Guía de estilo</span>
          </div>
          <DialogTitle className="font-playfair text-2xl sm:text-3xl font-bold text-foreground">
            Encontrá tu Estilo Ideal
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-xs sm:text-sm">
            Elegí la zona y el acabado para ver opciones del catálogo.
          </DialogDescription>
        </DialogHeader>

        <div className="min-w-0 overflow-y-auto overscroll-contain">
          <GuidedStyleSelector key={sessionKey} />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default StyleAdvisorModal;
