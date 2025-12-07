import { Leaf, BarChart3, CheckCircle, AlertTriangle, ChevronRight, LogIn, LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ScanButton } from '@/components/ScanButton';
import { StatsCard } from '@/components/StatsCard';
import { RecentScanCard } from '@/components/RecentScanCard';
import { BottomNavigation } from '@/components/BottomNavigation';
import { Button } from '@/components/ui/button';
import { useHistory } from '@/hooks/useHistory';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { history, getStats, isLoading } = useHistory();
  const { user, isAuthenticated, signOut, isLoading: authLoading } = useAuth();
  const stats = getStats();

  const recentScans = history.slice(0, 3);

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      toast({
        title: 'เกิดข้อผิดพลาด',
        description: 'ไม่สามารถออกจากระบบได้',
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'ออกจากระบบแล้ว',
        description: 'ขอบคุณที่ใช้บริการ',
      });
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-95" />
        <div className="absolute inset-0 bg-[url('/placeholder.svg')] opacity-5" />
        
        <div className="relative px-4 pt-8 pb-16">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <Leaf className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Tomato Doctor</h1>
                <p className="text-sm text-white/80">ระบบตรวจโรคใบมะเขือเทศ</p>
              </div>
            </div>
            
            {/* Auth Button */}
            {!authLoading && (
              isAuthenticated ? (
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-white/20 rounded-full">
                    <User className="w-4 h-4 text-white" />
                    <span className="text-sm text-white truncate max-w-[100px]">
                      {user?.email?.split('@')[0]}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleSignOut}
                    className="text-white hover:bg-white/20"
                  >
                    <LogOut className="w-5 h-5" />
                  </Button>
                </div>
              ) : (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => navigate('/auth')}
                  className="bg-white/20 text-white hover:bg-white/30 border-0"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  เข้าสู่ระบบ
                </Button>
              )
            )}
          </div>

          <div className="text-center text-white">
            <p className="text-lg font-medium mb-2">
              วิเคราะห์โรคพืชด้วย AI
            </p>
            <p className="text-sm text-white/70">
              ถ่ายรูปใบมะเขือเทศเพื่อตรวจสอบโรค
            </p>
          </div>
        </div>
      </header>

      {/* Scan Button - Floating */}
      <div className="flex justify-center -mt-12 mb-6 relative z-10">
        <ScanButton size="large" />
      </div>

      {/* Main Content */}
      <main className="px-4 space-y-6">
        {/* Guest Login Prompt */}
        {!isAuthenticated && !authLoading && (
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <LogIn className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-foreground">ซิงค์ประวัติข้ามอุปกรณ์</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  เข้าสู่ระบบเพื่อบันทึกและเข้าถึงประวัติสแกนได้ทุกที่
                </p>
                <Button
                  variant="link"
                  className="h-auto p-0 mt-2 text-primary"
                  onClick={() => navigate('/auth')}
                >
                  เข้าสู่ระบบหรือสมัครสมาชิก
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Stats Section */}
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-3">สถิติการสแกน</h2>
          <div className="grid grid-cols-2 gap-3">
            <StatsCard
              label="สแกนทั้งหมด"
              value={stats.totalScans}
              icon={<BarChart3 className="w-5 h-5" />}
            />
            <StatsCard
              label="ใบสุขภาพดี"
              value={stats.healthyCount}
              icon={<CheckCircle className="w-5 h-5" />}
              variant="success"
            />
            <StatsCard
              label="พบโรค"
              value={stats.diseaseCount}
              icon={<AlertTriangle className="w-5 h-5" />}
              variant="warning"
            />
            <StatsCard
              label="โรคที่พบบ่อย"
              value={stats.mostCommonDisease || '-'}
              icon={<Leaf className="w-5 h-5" />}
              variant="destructive"
            />
          </div>
        </section>

        {/* Recent Scans Section */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-foreground">การสแกนล่าสุด</h2>
            {history.length > 0 && (
              <button
                onClick={() => navigate('/history')}
                className="text-sm text-primary hover:underline flex items-center gap-1"
              >
                ดูทั้งหมด
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {isLoading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : recentScans.length > 0 ? (
            <div className="space-y-3">
              {recentScans.map((item) => (
                <RecentScanCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-secondary/30 rounded-xl">
              <Leaf className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">ยังไม่มีประวัติการสแกน</p>
              <p className="text-sm text-muted-foreground mt-1">
                กดปุ่มสแกนเพื่อเริ่มต้นใช้งาน
              </p>
            </div>
          )}
        </section>

        {/* Quick Actions */}
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-3">เมนูลัด</h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => navigate('/diseases')}
              className="flex items-center gap-3 p-4 bg-card rounded-xl border border-border/50 hover:border-primary/30 transition-colors"
            >
              <div className="p-2 rounded-lg bg-primary/10">
                <Leaf className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-medium text-foreground">คลังความรู้โรค</p>
                <p className="text-xs text-muted-foreground">เรียนรู้โรคต่างๆ</p>
              </div>
            </button>
            <button
              onClick={() => navigate('/history')}
              className="flex items-center gap-3 p-4 bg-card rounded-xl border border-border/50 hover:border-primary/30 transition-colors"
            >
              <div className="p-2 rounded-lg bg-secondary">
                <BarChart3 className="w-5 h-5 text-foreground" />
              </div>
              <div className="text-left">
                <p className="font-medium text-foreground">ประวัติทั้งหมด</p>
                <p className="text-xs text-muted-foreground">ดูผลการสแกน</p>
              </div>
            </button>
          </div>
        </section>
      </main>

      <BottomNavigation />
    </div>
  );
};

export default Index;
