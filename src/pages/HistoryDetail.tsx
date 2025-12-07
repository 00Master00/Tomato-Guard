import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { th } from 'date-fns/locale';
import { useHistory } from '@/hooks/useHistory';
import { getDiseaseById } from '@/data/diseases';
import { ScanResultCard } from '@/components/ScanResultCard';
import { BottomNavigation } from '@/components/BottomNavigation';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const HistoryDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getHistoryItem, removeFromHistory } = useHistory();

  const item = id ? getHistoryItem(id) : null;
  const disease = item ? getDiseaseById(item.diseaseId) : null;

  if (!item || !disease) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <h2 className="text-xl font-semibold mb-2">ไม่พบข้อมูล</h2>
        <p className="text-muted-foreground mb-4">ไม่พบประวัติการสแกนที่เลือก</p>
        <Button onClick={() => navigate('/history')}>กลับไปยังประวัติ</Button>
      </div>
    );
  }

  const handleDelete = () => {
    removeFromHistory(item.id);
    navigate('/history');
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border/50">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 rounded-lg hover:bg-secondary transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg font-semibold">รายละเอียดการสแกน</h1>
              <p className="text-xs text-muted-foreground">
                {format(new Date(item.scannedAt), 'd MMMM yyyy, HH:mm น.', {
                  locale: th,
                })}
              </p>
            </div>
          </div>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="icon" className="text-destructive">
                <Trash2 className="w-5 h-5" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>ลบรายการนี้?</AlertDialogTitle>
                <AlertDialogDescription>
                  การดำเนินการนี้ไม่สามารถย้อนกลับได้ รายการนี้จะถูกลบออกจากประวัติ
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>ยกเลิก</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  className="bg-destructive hover:bg-destructive/90"
                >
                  ลบ
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-6">
        <ScanResultCard
          disease={disease}
          confidence={item.confidence}
          imageDataUrl={item.imageDataUrl}
          isHealthy={item.isHealthy}
          onSaveToHistory={() => {}}
          onScanAgain={() => navigate('/scan')}
        />
      </main>

      <BottomNavigation />
    </div>
  );
};

export default HistoryDetailPage;
