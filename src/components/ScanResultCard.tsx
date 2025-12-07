import { CheckCircle, AlertTriangle, XCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { Disease } from '@/types/disease';
import { getSeverityBgColor, getSeverityLabel } from '@/data/diseases';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface ScanResultCardProps {
  disease: Disease;
  confidence: number;
  imageDataUrl: string;
  isHealthy: boolean;
  onSaveToHistory: () => void;
  onScanAgain: () => void;
}

export const ScanResultCard = ({
  disease,
  confidence,
  imageDataUrl,
  isHealthy,
  onSaveToHistory,
  onScanAgain,
}: ScanResultCardProps) => {
  const [expandedSections, setExpandedSections] = useState({
    symptoms: true,
    causes: false,
    treatments: false,
    preventions: false,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const StatusIcon = isHealthy ? CheckCircle : confidence > 70 ? XCircle : AlertTriangle;
  const statusColor = isHealthy ? 'text-success' : 'text-destructive';

  return (
    <div className="space-y-4 animate-fade-in-up">
      {/* Header Card */}
      <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
        <div className="flex gap-4 p-4">
          <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
            <img
              src={imageDataUrl}
              alt="ภาพที่สแกน"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <StatusIcon className={cn("w-5 h-5", statusColor)} />
              <span
                className={cn(
                  "px-2 py-0.5 text-xs rounded-full font-medium",
                  getSeverityBgColor(disease.severity)
                )}
              >
                {getSeverityLabel(disease.severity)}
              </span>
            </div>
            <h2 className="text-xl font-bold text-foreground">
              {disease.nameTh}
            </h2>
            <p className="text-sm text-muted-foreground">{disease.name}</p>
            <div className="mt-2 flex items-center gap-2">
              <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    isHealthy ? "bg-success" : "bg-destructive"
                  )}
                  style={{ width: `${confidence}%` }}
                />
              </div>
              <span className="text-sm font-medium text-foreground">
                {Math.round(confidence)}%
              </span>
            </div>
          </div>
        </div>

        <div className="px-4 pb-4">
          <p className="text-sm text-muted-foreground">{disease.description}</p>
        </div>

        {/* Reference Image */}
        {!isHealthy && (
          <div className="px-4 pb-4">
            <p className="text-xs text-muted-foreground mb-2">ภาพตัวอย่างโรค:</p>
            <div className="w-full h-32 rounded-lg overflow-hidden">
              <img
                src={disease.imageUrl}
                alt={disease.nameTh}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}
      </div>

      {/* Collapsible Sections */}
      <div className="space-y-2">
        {/* Symptoms */}
        <div className="bg-card rounded-xl border border-border/50 overflow-hidden">
          <button
            onClick={() => toggleSection('symptoms')}
            className="w-full flex items-center justify-between p-4"
          >
            <span className="font-semibold text-foreground">อาการ</span>
            {expandedSections.symptoms ? (
              <ChevronUp className="w-5 h-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            )}
          </button>
          {expandedSections.symptoms && (
            <div className="px-4 pb-4">
              <ul className="space-y-2">
                {disease.symptoms.map((symptom, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    {symptom}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Causes - only show if not healthy */}
        {!isHealthy && disease.causes.length > 0 && (
          <div className="bg-card rounded-xl border border-border/50 overflow-hidden">
            <button
              onClick={() => toggleSection('causes')}
              className="w-full flex items-center justify-between p-4"
            >
              <span className="font-semibold text-foreground">สาเหตุ</span>
              {expandedSections.causes ? (
                <ChevronUp className="w-5 h-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-5 h-5 text-muted-foreground" />
              )}
            </button>
            {expandedSections.causes && (
              <div className="px-4 pb-4">
                <ul className="space-y-2">
                  {disease.causes.map((cause, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2 flex-shrink-0" />
                      {cause}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Treatments */}
        <div className="bg-card rounded-xl border border-border/50 overflow-hidden">
          <button
            onClick={() => toggleSection('treatments')}
            className="w-full flex items-center justify-between p-4"
          >
            <span className="font-semibold text-foreground">
              {isHealthy ? 'การดูแลรักษา' : 'วิธีรักษา'}
            </span>
            {expandedSections.treatments ? (
              <ChevronUp className="w-5 h-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            )}
          </button>
          {expandedSections.treatments && (
            <div className="px-4 pb-4">
              <ul className="space-y-2">
                {disease.treatments.map((treatment, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-success mt-2 flex-shrink-0" />
                    {treatment}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Preventions */}
        <div className="bg-card rounded-xl border border-border/50 overflow-hidden">
          <button
            onClick={() => toggleSection('preventions')}
            className="w-full flex items-center justify-between p-4"
          >
            <span className="font-semibold text-foreground">วิธีป้องกัน</span>
            {expandedSections.preventions ? (
              <ChevronUp className="w-5 h-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            )}
          </button>
          {expandedSections.preventions && (
            <div className="px-4 pb-4">
              <ul className="space-y-2">
                {disease.preventions.map((prevention, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-info mt-2 flex-shrink-0" />
                    {prevention}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-2">
        <Button variant="outline" onClick={onScanAgain} className="flex-1">
          สแกนใหม่
        </Button>
        <Button
          onClick={onSaveToHistory}
          className="flex-1 gradient-primary hover:opacity-90"
        >
          บันทึกลงประวัติ
        </Button>
      </div>
    </div>
  );
};
