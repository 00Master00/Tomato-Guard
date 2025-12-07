import { useRef, useState } from 'react';
import { Camera, Upload, X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ImageUploaderProps {
  onImageSelect: (imageDataUrl: string) => void;
  isAnalyzing?: boolean;
  className?: string;
}

export const ImageUploader = ({
  onImageSelect,
  isAnalyzing = false,
  className,
}: ImageUploaderProps) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setPreviewUrl(result);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const clearImage = () => {
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  const handleAnalyze = () => {
    if (previewUrl) {
      onImageSelect(previewUrl);
    }
  };

  return (
    <div className={cn("w-full", className)}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
        className="hidden"
      />

      {!previewUrl ? (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={cn(
            "relative border-2 border-dashed rounded-2xl p-8",
            "flex flex-col items-center justify-center gap-4",
            "transition-all duration-200",
            dragActive
              ? "border-primary bg-primary/5"
              : "border-border hover:border-primary/50"
          )}
        >
          <div className="p-4 rounded-full bg-secondary">
            <Upload className="w-8 h-8 text-primary" />
          </div>
          <div className="text-center">
            <p className="font-medium text-foreground">
              ลากและวางรูปภาพที่นี่
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              หรือเลือกจากตัวเลือกด้านล่าง
            </p>
          </div>

          <div className="flex gap-3 mt-4">
            <Button
              variant="outline"
              onClick={() => cameraInputRef.current?.click()}
              className="gap-2"
            >
              <Camera className="w-4 h-4" />
              ถ่ายรูป
            </Button>
            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              className="gap-2"
            >
              <Upload className="w-4 h-4" />
              เลือกไฟล์
            </Button>
          </div>
        </div>
      ) : (
        <div className="relative">
          <div className="relative rounded-2xl overflow-hidden aspect-square bg-muted">
            <img
              src={previewUrl}
              alt="ภาพที่เลือก"
              className="w-full h-full object-cover"
            />

            {isAnalyzing && (
              <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
                <div className="relative w-full h-1 bg-primary/20 overflow-hidden">
                  <div className="absolute inset-y-0 left-0 w-full bg-primary animate-scan" />
                </div>
                <div className="flex items-center gap-2 text-primary">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="font-medium">กำลังวิเคราะห์...</span>
                </div>
              </div>
            )}
          </div>

          {!isAnalyzing && (
            <button
              onClick={clearImage}
              className="absolute top-3 right-3 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-destructive hover:text-destructive-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}

          {!isAnalyzing && (
            <div className="mt-4 flex gap-3">
              <Button
                variant="outline"
                onClick={clearImage}
                className="flex-1"
              >
                เลือกใหม่
              </Button>
              <Button
                onClick={handleAnalyze}
                className="flex-1 gradient-primary hover:opacity-90"
              >
                วิเคราะห์โรค
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
