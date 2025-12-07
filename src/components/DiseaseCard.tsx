import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Disease } from '@/types/disease';
import { getSeverityBgColor, getSeverityLabel } from '@/data/diseases';
import { cn } from '@/lib/utils';

interface DiseaseCardProps {
  disease: Disease;
  className?: string;
}

export const DiseaseCard = ({ disease, className }: DiseaseCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/diseases/${disease.id}`);
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        "flex items-center gap-4 w-full p-4 rounded-xl bg-card border border-border/50",
        "hover:border-primary/30 hover:shadow-md transition-all duration-200",
        "text-left",
        className
      )}
    >
      <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
        <img
          src={disease.imageUrl}
          alt={disease.nameTh}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="font-semibold text-foreground truncate">
            {disease.nameTh}
          </h4>
          <span
            className={cn(
              "px-2 py-0.5 text-xs rounded-full font-medium flex-shrink-0",
              getSeverityBgColor(disease.severity)
            )}
          >
            {getSeverityLabel(disease.severity)}
          </span>
        </div>
        <p className="text-sm text-muted-foreground truncate">
          {disease.name}
        </p>
        <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
          {disease.description}
        </p>
      </div>

      <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
    </button>
  );
};
