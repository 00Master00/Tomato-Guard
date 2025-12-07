import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { ImageUploader } from '@/components/ImageUploader';
import { ScanResultCard } from '@/components/ScanResultCard';
import { BottomNavigation } from '@/components/BottomNavigation';
import { useHistory } from '@/hooks/useHistory';
import { diseases, getDiseaseById } from '@/data/diseases';
import { Disease } from '@/types/disease';
import { supabase } from '@/integrations/supabase/client';

interface AnalysisResult {
  disease: Disease;
  confidence: number;
  isHealthy: boolean;
}

const ScanPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { addToHistory } = useHistory();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [currentImageUrl, setCurrentImageUrl] = useState<string>('');

  const handleImageSelect = async (imageDataUrl: string) => {
    setCurrentImageUrl(imageDataUrl);
    setIsAnalyzing(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke('analyze-leaf', {
        body: { imageDataUrl },
      });

      if (error) {
        console.error('Edge function error:', error);
        throw new Error(error.message || 'ไม่สามารถวิเคราะห์รูปภาพได้');
      }

      if (data?.error) {
        if (data.error.includes('Rate limit')) {
          toast({
            title: 'คำขอมากเกินไป',
            description: 'กรุณารอสักครู่แล้วลองใหม่อีกครั้ง',
            variant: 'destructive',
          });
          return;
        }
        if (data.error.includes('Payment required')) {
          toast({
            title: 'ต้องเติมเครดิต',
            description: 'กรุณาเติมเครดิตใน Lovable AI workspace',
            variant: 'destructive',
          });
          return;
        }
        throw new Error(data.error);
      }

      const diseaseId = data.diseaseId || 'healthy';
      const confidence = data.confidence || 0;
      const isHealthy = diseaseId === 'healthy';

      const disease = getDiseaseById(diseaseId) || diseases[0];

      setResult({
        disease,
        confidence,
        isHealthy,
      });
    } catch (error) {
      console.error('Analysis error:', error);
      toast({
        title: 'เกิดข้อผิดพลาด',
        description: error instanceof Error ? error.message : 'ไม่สามารถวิเคราะห์รูปภาพได้ กรุณาลองใหม่อีกครั้ง',
        variant: 'destructive',
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveToHistory = () => {
    if (!result || !currentImageUrl) return;

    addToHistory({
      diseaseId: result.disease.id,
      diseaseName: result.disease.name,
      diseaseNameTh: result.disease.nameTh,
      confidence: result.confidence,
      imageDataUrl: currentImageUrl,
      isHealthy: result.isHealthy,
      severity: result.disease.severity,
    });

    toast({
      title: 'บันทึกสำเร็จ',
      description: 'บันทึกผลการสแกนลงประวัติแล้ว',
    });

    navigate('/history');
  };

  const handleScanAgain = () => {
    setResult(null);
    setCurrentImageUrl('');
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border/50">
        <div className="flex items-center gap-3 px-4 h-14">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 rounded-lg hover:bg-secondary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold">สแกนใบมะเขือเทศ</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-6">
        {!result ? (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-foreground mb-2">
                วิเคราะห์โรคด้วย AI
              </h2>
              <p className="text-muted-foreground">
                ถ่ายรูปหรือเลือกภาพใบมะเขือเทศที่ต้องการตรวจสอบ
              </p>
            </div>

            <ImageUploader
              onImageSelect={handleImageSelect}
              isAnalyzing={isAnalyzing}
            />

            <div className="bg-secondary/50 rounded-xl p-4">
              <h3 className="font-medium text-foreground mb-2">
                💡 เคล็ดลับการถ่ายรูป
              </h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• ถ่ายใบที่แสดงอาการชัดเจน</li>
                <li>• ให้แสงสว่างเพียงพอ</li>
                <li>• ถ่ายใกล้ๆ ให้เห็นรายละเอียด</li>
                <li>• หลีกเลี่ยงภาพเบลอ</li>
              </ul>
            </div>
          </div>
        ) : (
          <ScanResultCard
            disease={result.disease}
            confidence={result.confidence}
            imageDataUrl={currentImageUrl}
            isHealthy={result.isHealthy}
            onSaveToHistory={handleSaveToHistory}
            onScanAgain={handleScanAgain}
          />
        )}
      </main>

      <BottomNavigation />
    </div>
  );
};

export default ScanPage;
