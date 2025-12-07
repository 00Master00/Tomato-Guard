export interface Disease {
  id: string;
  name: string;
  nameTh: string;
  description: string;
  symptoms: string[];
  causes: string[];
  treatments: string[];
  preventions: string[];
  severity: 'low' | 'medium' | 'high';
  imageUrl: string;
}

export interface ScanResult {
  id: string;
  disease: Disease;
  confidence: number;
  imageDataUrl: string;
  scannedAt: Date;
  isHealthy: boolean;
}

export interface HistoryItem {
  id: string;
  diseaseId: string;
  diseaseName: string;
  diseaseNameTh: string;
  confidence: number;
  imageDataUrl: string;
  scannedAt: string;
  isHealthy: boolean;
  severity: 'low' | 'medium' | 'high';
}
