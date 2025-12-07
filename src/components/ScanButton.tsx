import { Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ScanButtonProps {
  size?: 'default' | 'large';
  className?: string;
}

export const ScanButton = ({ size = 'default', className }: ScanButtonProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/scan');
  };

  if (size === 'large') {
    return (
      <button
        onClick={handleClick}
        className={cn(
          "relative group w-40 h-40 rounded-full gradient-primary",
          "flex items-center justify-center",
          "shadow-lg hover:shadow-xl transition-all duration-300",
          "animate-pulse-glow",
          className
        )}
      >
        <div className="absolute inset-2 rounded-full bg-card/10 backdrop-blur-sm" />
        <div className="relative flex flex-col items-center gap-2 text-primary-foreground">
          <Camera className="w-12 h-12" />
          <span className="text-lg font-semibold">สแกน</span>
        </div>
      </button>
    );
  }

  return (
    <Button
      onClick={handleClick}
      className={cn("gradient-primary hover:opacity-90 gap-2", className)}
    >
      <Camera className="w-5 h-5" />
      <span>สแกนใบไม้</span>
    </Button>
  );
};
