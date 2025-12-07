import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, Stethoscope, Shield, Bug } from 'lucide-react';
import { getDiseaseById, getSeverityBgColor, getSeverityLabel } from '@/data/diseases';
import { BottomNavigation } from '@/components/BottomNavigation';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const DiseaseDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const disease = id ? getDiseaseById(id) : null;

  if (!disease) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <h2 className="text-xl font-semibold mb-2">ไม่พบข้อมูล</h2>
        <p className="text-muted-foreground mb-4">ไม่พบข้อมูลโรคที่เลือก</p>
        <Button onClick={() => navigate('/diseases')}>กลับไปยังคลังโรค</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header with Image */}
      <div className="relative">
        <div className="h-48 bg-secondary">
          <img
            src={disease.imageUrl}
            alt={disease.nameTh}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>

        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>

      {/* Main Content */}
      <main className="px-4 -mt-16 relative z-10 space-y-4">
        {/* Title Card */}
        <div className="bg-card rounded-xl border border-border/50 p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                {disease.nameTh}
              </h1>
              <p className="text-muted-foreground">{disease.name}</p>
            </div>
            <span
              className={cn(
                "px-3 py-1 text-sm rounded-full font-medium",
                getSeverityBgColor(disease.severity)
              )}
            >
              ความรุนแรง: {getSeverityLabel(disease.severity)}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">{disease.description}</p>
        </div>

        {/* Symptoms Section */}
        <div className="bg-card rounded-xl border border-border/50 p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 rounded-lg bg-info/10">
              <AlertTriangle className="w-5 h-5 text-info" />
            </div>
            <h2 className="font-semibold text-foreground">อาการ</h2>
          </div>
          <ul className="space-y-2">
            {disease.symptoms.map((symptom, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-info mt-2 flex-shrink-0" />
                {symptom}
              </li>
            ))}
          </ul>
        </div>

        {/* Causes Section */}
        {disease.causes.length > 0 && (
          <div className="bg-card rounded-xl border border-border/50 p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 rounded-lg bg-destructive/10">
                <Bug className="w-5 h-5 text-destructive" />
              </div>
              <h2 className="font-semibold text-foreground">สาเหตุ</h2>
            </div>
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

        {/* Treatments Section */}
        <div className="bg-card rounded-xl border border-border/50 p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 rounded-lg bg-success/10">
              <Stethoscope className="w-5 h-5 text-success" />
            </div>
            <h2 className="font-semibold text-foreground">
              {disease.id === 'healthy' ? 'การดูแลรักษา' : 'วิธีรักษา'}
            </h2>
          </div>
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

        {/* Preventions Section */}
        <div className="bg-card rounded-xl border border-border/50 p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <h2 className="font-semibold text-foreground">วิธีป้องกัน</h2>
          </div>
          <ul className="space-y-2">
            {disease.preventions.map((prevention, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                {prevention}
              </li>
            ))}
          </ul>
        </div>

        {/* Action Button */}
        <Button
          onClick={() => navigate('/scan')}
          className="w-full gradient-primary hover:opacity-90"
        >
          สแกนใบของคุณ
        </Button>
      </main>

      <BottomNavigation />
    </div>
  );
};

export default DiseaseDetailPage;
