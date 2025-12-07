import { useState } from 'react';
import { ArrowLeft, Search, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { diseases } from '@/data/diseases';
import { DiseaseCard } from '@/components/DiseaseCard';
import { BottomNavigation } from '@/components/BottomNavigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type SeverityFilter = 'all' | 'low' | 'medium' | 'high';

const DiseasesPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>('all');

  const filteredDiseases = diseases.filter((disease) => {
    const matchesSearch =
      disease.nameTh.toLowerCase().includes(searchQuery.toLowerCase()) ||
      disease.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity =
      severityFilter === 'all' || disease.severity === severityFilter;
    return matchesSearch && matchesSeverity;
  });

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
          <h1 className="text-lg font-semibold">คลังความรู้โรค</h1>
        </div>

        {/* Search and Filter */}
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

          <div className="flex gap-2 overflow-x-auto pb-1">
            <Button
              variant={severityFilter === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSeverityFilter('all')}
              className={cn(
                severityFilter === 'all' && 'gradient-primary'
              )}
            >
              ทั้งหมด
            </Button>
            <Button
              variant={severityFilter === 'low' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSeverityFilter('low')}
              className={cn(
                severityFilter === 'low' && 'bg-success hover:bg-success/90'
              )}
            >
              ต่ำ
            </Button>
            <Button
              variant={severityFilter === 'medium' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSeverityFilter('medium')}
              className={cn(
                severityFilter === 'medium' && 'bg-warning hover:bg-warning/90'
              )}
            >
              ปานกลาง
            </Button>
            <Button
              variant={severityFilter === 'high' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSeverityFilter('high')}
              className={cn(
                severityFilter === 'high' && 'bg-destructive hover:bg-destructive/90'
              )}
            >
              สูง
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-4">
        <p className="text-sm text-muted-foreground mb-4">
          พบ {filteredDiseases.length} โรค
        </p>

        {filteredDiseases.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">ไม่พบโรคที่ตรงกับการค้นหา</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredDiseases.map((disease) => (
              <DiseaseCard key={disease.id} disease={disease} />
            ))}
          </div>
        )}
      </main>

      <BottomNavigation />
    </div>
  );
};

export default DiseasesPage;
