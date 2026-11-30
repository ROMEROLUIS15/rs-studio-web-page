import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { UploadCloud, Camera, Sparkles, Image as ImageIcon, X } from "lucide-react";
import type { StyleGoal } from "@/lib/style-advisor";

interface ImageUploaderProps {
  onAnalyze: (base64Image: string, goal: StyleGoal) => void;
  onInputChange: () => void;
  isLoading: boolean;
}

const acceptedImageTypes = ["image/jpeg", "image/png", "image/webp"];
const maxImageBytes = 4 * 1024 * 1024;

export const ImageUploader = ({ onAnalyze, onInputChange, isLoading }: ImageUploaderProps) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [goal, setGoal] = useState<StyleGoal>("natural");
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const readerRef = useRef<FileReader | null>(null);

  useEffect(() => () => readerRef.current?.abort(), []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (isLoading) return;
    readerRef.current?.abort();
    onInputChange();
    setPreview(null);
    setFileError(null);
    if (!acceptedImageTypes.includes(file.type) || file.size === 0 || file.size > maxImageBytes) {
      setFileError("Elegí una imagen JPG, PNG o WebP de hasta 4 MB.");
      return;
    }
    const reader = new FileReader();
    readerRef.current = reader;
    reader.onload = () => {
      if (readerRef.current === reader && typeof reader.result === "string") setPreview(reader.result);
    };
    reader.onerror = () => {
      if (readerRef.current === reader) setFileError("No se pudo leer la foto. Elegí otra imagen.");
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleClear = () => {
    readerRef.current?.abort();
    readerRef.current = null;
    onInputChange();
    setPreview(null);
  };

  const handleGoalChange = (nextGoal: StyleGoal) => {
    if (nextGoal === goal) return;
    onInputChange();
    setGoal(nextGoal);
  };

  return (
    <div className="space-y-6">
      <input
        ref={fileInputRef}
        type="file"
        accept={acceptedImageTypes.join(",")}
        onChange={handleFileChange}
        className="hidden"
        disabled={isLoading}
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept={acceptedImageTypes.join(",")}
        capture="environment"
        onChange={handleFileChange}
        className="hidden"
        disabled={isLoading}
      />

      {fileError && <p role="alert" className="text-sm text-destructive">{fileError}</p>}

      {/* Upload Box / Preview */}
      {!preview ? (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          className="border-2 border-dashed border-primary/40 hover:border-primary rounded-3xl p-8 sm:p-12 text-center bg-primary/5 hover:bg-primary/10 transition-all duration-300 group"
        >
          <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
            <UploadCloud className="w-8 h-8" />
          </div>
          <h4 className="font-playfair text-xl font-bold text-foreground mb-1">
            Subí una foto de inspiración
          </h4>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-sm mx-auto mb-5 leading-relaxed">
            Una captura de Pinterest, Instagram o una foto de tus pestañas, cejas o uñas actuales. JPG, PNG o WebP de hasta 4 MB.
          </p>
          <div className="flex justify-center gap-3">
            <Button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isLoading}
              variant="outline"
              size="sm"
              className="rounded-full border-primary/30 text-primary text-xs gap-1.5"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Elegir Imagen</span>
            </Button>
            <Button
              type="button"
              onClick={() => cameraInputRef.current?.click()}
              disabled={isLoading}
              size="sm"
              className="btn-beauty text-xs gap-1.5"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Tomar Foto</span>
            </Button>
          </div>
        </div>
      ) : (
        <div className="relative rounded-2xl overflow-hidden border border-border bg-black/5 max-h-72 flex items-center justify-center">
          <img
            src={preview}
            alt="Referencia elegida"
            className="w-full h-full max-h-72 object-contain"
          />
          <button
            type="button"
            onClick={handleClear}
            disabled={isLoading}
            className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors"
            title="Quitar foto"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Goal Selector */}
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block">
          ¿Qué tipo de resultado buscas?
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {([
            { id: "natural", label: "🌿 Sutil & Diario" },
            { id: "dramatico", label: "✨ Volumen Glam" },
            { id: "evento", label: "💎 Fiesta / Ocasión" },
            { id: "diario", label: "☕ Práctico & Duradero" },
          ] as const).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleGoalChange(item.id)}
              disabled={isLoading}
              aria-pressed={goal === item.id}
              className={`p-2.5 rounded-xl text-xs font-medium border text-center transition-all ${
                goal === item.id
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-card border-border hover:bg-muted text-muted-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <Button
        onClick={() => preview && onAnalyze(preview, goal)}
        disabled={!preview || isLoading}
        className="w-full btn-beauty py-3.5 text-sm flex items-center justify-center gap-2"
      >
        <Sparkles className="w-4 h-4 animate-pulse" />
        <span>{isLoading ? "Consultando el catálogo..." : "Ver sugerencia de demostración"}</span>
      </Button>
    </div>
  );
};
