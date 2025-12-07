import { format } from 'date-fns';
import { th } from 'date-fns/locale';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { HistoryItem } from '@/types/disease';
import { getSeverityBgColor, getSeverityLabel } from '@/data/diseases';
import { cn } from '@/lib/utils';

interface RecentScanCardProps {
  item: HistoryItem;
  className?: string;
}

export const RecentScanCard = ({ item, className }: RecentScanCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/history/${item.id}`);
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        "flex items-center gap-3 w-full p-3 rounded-xl bg-card border border-border/50",
        "hover:border-primary/30 hover:shadow-md transition-all duration-200",
        "text-left",
        className
      )}
    >
      <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
        <img
          src={item.imageDataUrl}
          alt={item.diseaseNameTh}
          className="w-full h-full object-cover"
        />
        {!item.isHealthy && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-destructive" />
        )}
        {item.isHealthy && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-success" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h4 className="font-medium text-foreground truncate">
            {item.diseaseNameTh}
          </h4>
          <span
            className={cn(
              "px-2 py-0.5 text-xs rounded-full font-medium",
              getSeverityBgColor(item.severity)
            )}
          >
            {getSeverityLabel(item.severity)}
          </span>
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">
          {format(new Date(item.scannedAt), 'd MMM yyyy, HH:mm', { locale: th })}
        </p>
        <p className="text-xs text-primary mt-0.5">
          ความมั่นใจ: {Math.round(item.confidence)}%
        </p>
      </div>

      <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
    </button>
  );
};
