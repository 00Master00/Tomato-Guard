import { useState } from 'react';
import { ArrowLeft, Trash2, Search, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { th } from 'date-fns/locale';
import { useHistory } from '@/hooks/useHistory';
import { BottomNavigation } from '@/components/BottomNavigation';
import { getSeverityBgColor, getSeverityLabel } from '@/data/diseases';
import { Input } from '@/components/ui/input';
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
import { cn } from '@/lib/utils';

const HistoryPage = () => {
  const navigate = useNavigate();
  const { history, removeFromHistory, clearHistory } = useHistory();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterHealthy, setFilterHealthy] = useState<boolean | null>(null);

  const filteredHistory = history.filter((item) => {
    const matchesSearch = item.diseaseNameTh
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesFilter =
      filterHealthy === null || item.isHealthy === filterHealthy;
    return matchesSearch && matchesFilter;
  });

  const handleItemClick = (id: string) => {
    navigate(`/history/${id}`);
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
            <h1 className="text-lg font-semibold">ประวัติการสแกน</h1>
          </div>

          {history.length > 0 && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="icon" className="text-destructive">
                  <Trash2 className="w-5 h-5" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>ลบประวัติทั้งหมด?</AlertDialogTitle>
                  <AlertDialogDescription>
                    การดำเนินการนี้ไม่สามารถย้อนกลับได้ ประวัติการสแกนทั้งหมดจะถูกลบออก
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>ยกเลิก</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={clearHistory}
                    className="bg-destructive hover:bg-destructive/90"
                  >
                    ลบทั้งหมด
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>

        {/* Search and Filter */}
        {history.length > 0 && (
          <div className="px-4 pb-3 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="ค้นหาโรค..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            <div className="flex gap-2">
              <Button
                variant={filterHealthy === null ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterHealthy(null)}
                className={cn(
                  filterHealthy === null && 'gradient-primary'
                )}
              >
                ทั้งหมด
              </Button>
              <Button
                variant={filterHealthy === true ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterHealthy(true)}
                className={cn(
                  filterHealthy === true && 'bg-success hover:bg-success/90'
                )}
              >
                สุขภาพดี
              </Button>
              <Button
                variant={filterHealthy === false ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterHealthy(false)}
                className={cn(
                  filterHealthy === false && 'bg-destructive hover:bg-destructive/90'
                )}
              >
                พบโรค
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="px-4 py-4">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="p-4 rounded-full bg-secondary mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-medium text-foreground mb-2">
              ยังไม่มีประวัติการสแกน
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              เริ่มสแกนใบมะเขือเทศเพื่อดูประวัติที่นี่
            </p>
            <Button onClick={() => navigate('/scan')} className="gradient-primary">
              เริ่มสแกน
            </Button>
          </div>
        ) : filteredHistory.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">ไม่พบผลลัพธ์ที่ตรงกับการค้นหา</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredHistory.map((item) => (
              <div
                key={item.id}
                className="relative bg-card rounded-xl border border-border/50 overflow-hidden"
              >
                <button
                  onClick={() => handleItemClick(item.id)}
                  className="w-full flex items-center gap-3 p-3 text-left hover:bg-secondary/50 transition-colors"
                >
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={item.imageDataUrl}
                      alt={item.diseaseNameTh}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className={cn(
                        "absolute bottom-0 left-0 right-0 h-1",
                        item.isHealthy ? 'bg-success' : 'bg-destructive'
                      )}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-foreground truncate">
                        {item.diseaseNameTh}
                      </h4>
                      <span
                        className={cn(
                          "px-2 py-0.5 text-xs rounded-full font-medium flex-shrink-0",
                          getSeverityBgColor(item.severity)
                        )}
                      >
                        {getSeverityLabel(item.severity)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {item.diseaseName}
                    </p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xs text-muted-foreground">
                        {format(new Date(item.scannedAt), 'd MMM yyyy, HH:mm', {
                          locale: th,
                        })}
                      </p>
                      <p className="text-xs text-primary font-medium">
                        ความมั่นใจ: {Math.round(item.confidence)}%
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => removeFromHistory(item.id)}
                  className="absolute top-3 right-3 p-1.5 rounded-lg bg-background/80 hover:bg-destructive hover:text-destructive-foreground transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      <BottomNavigation />
    </div>
  );
};

export default HistoryPage;
