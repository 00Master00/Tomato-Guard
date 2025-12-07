import { useState, useEffect, useCallback } from 'react';
import { HistoryItem } from '@/types/disease';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';

const HISTORY_KEY = 'tomato-disease-history';
const MAX_HISTORY_ITEMS = 50;

export const useHistory = () => {
  const { user, isAuthenticated } = useAuth();
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load history from localStorage or Supabase
  useEffect(() => {
    const loadHistory = async () => {
      setIsLoading(true);
      
      if (isAuthenticated && user) {
        // Load from Supabase for authenticated users
        try {
          const { data, error } = await supabase
            .from('scan_history')
            .select('*')
            .eq('user_id', user.id)
            .order('scanned_at', { ascending: false });

          if (error) {
            console.error('Failed to load history from Supabase:', error);
          } else if (data) {
            const items: HistoryItem[] = data.map((row) => ({
              id: row.id,
              diseaseId: row.disease_id,
              diseaseName: row.disease_name,
              diseaseNameTh: row.disease_name, // Using disease_name as Thai name
              confidence: row.confidence,
              imageDataUrl: row.image_url || '',
              isHealthy: row.disease_id === 'healthy',
              severity: 'medium' as const, // Default severity
              scannedAt: row.scanned_at,
            }));
            setHistory(items);
          }
        } catch (error) {
          console.error('Error loading history:', error);
        }
      } else {
        // Load from localStorage for guests
        try {
          const stored = localStorage.getItem(HISTORY_KEY);
          if (stored) {
            const parsed = JSON.parse(stored);
            setHistory(parsed);
          }
        } catch (error) {
          console.error('Failed to load history from localStorage:', error);
        }
      }
      
      setIsLoading(false);
    };

    loadHistory();
  }, [isAuthenticated, user]);

  // Save history to localStorage (for guests)
  const saveLocalHistory = useCallback((items: HistoryItem[]) => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
    } catch (error) {
      console.error('Failed to save history:', error);
    }
  }, []);

  // Add new item to history
  const addToHistory = useCallback(async (item: Omit<HistoryItem, 'id' | 'scannedAt'>) => {
    const newItem: HistoryItem = {
      ...item,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      scannedAt: new Date().toISOString(),
    };

    if (isAuthenticated && user) {
      // Save to Supabase for authenticated users
      try {
        const { data, error } = await supabase
          .from('scan_history')
          .insert({
            user_id: user.id,
            disease_id: item.diseaseId,
            disease_name: item.diseaseNameTh,
            confidence: item.confidence,
            image_url: item.imageDataUrl,
            scanned_at: newItem.scannedAt,
          })
          .select()
          .single();

        if (error) {
          console.error('Failed to save to Supabase:', error);
          // Fall back to local storage
          setHistory(prev => {
            const updated = [newItem, ...prev].slice(0, MAX_HISTORY_ITEMS);
            saveLocalHistory(updated);
            return updated;
          });
        } else if (data) {
          const savedItem: HistoryItem = {
            ...newItem,
            id: data.id,
          };
          setHistory(prev => [savedItem, ...prev]);
          return savedItem;
        }
      } catch (error) {
        console.error('Error saving history:', error);
      }
    } else {
      // Save to localStorage for guests
      setHistory(prev => {
        const updated = [newItem, ...prev].slice(0, MAX_HISTORY_ITEMS);
        saveLocalHistory(updated);
        return updated;
      });
    }

    return newItem;
  }, [isAuthenticated, user, saveLocalHistory]);

  // Remove item from history
  const removeFromHistory = useCallback(async (id: string) => {
    if (isAuthenticated && user) {
      // Delete from Supabase
      try {
        const { error } = await supabase
          .from('scan_history')
          .delete()
          .eq('id', id)
          .eq('user_id', user.id);

        if (error) {
          console.error('Failed to delete from Supabase:', error);
        }
      } catch (error) {
        console.error('Error deleting history:', error);
      }
    } else {
      // Delete from localStorage
      saveLocalHistory(history.filter(item => item.id !== id));
    }

    setHistory(prev => prev.filter(item => item.id !== id));
  }, [isAuthenticated, user, history, saveLocalHistory]);

  // Clear all history
  const clearHistory = useCallback(async () => {
    if (isAuthenticated && user) {
      // Clear from Supabase
      try {
        const { error } = await supabase
          .from('scan_history')
          .delete()
          .eq('user_id', user.id);

        if (error) {
          console.error('Failed to clear Supabase history:', error);
        }
      } catch (error) {
        console.error('Error clearing history:', error);
      }
    } else {
      // Clear from localStorage
      localStorage.removeItem(HISTORY_KEY);
    }

    setHistory([]);
  }, [isAuthenticated, user]);

  // Get item by id
  const getHistoryItem = useCallback((id: string) => {
    return history.find(item => item.id === id);
  }, [history]);

  // Get statistics
  const getStats = useCallback(() => {
    const totalScans = history.length;
    const healthyCount = history.filter(h => h.isHealthy).length;
    const diseaseCount = totalScans - healthyCount;
    
    const diseaseCounts: Record<string, number> = {};
    history.forEach(h => {
      if (!h.isHealthy) {
        diseaseCounts[h.diseaseNameTh] = (diseaseCounts[h.diseaseNameTh] || 0) + 1;
      }
    });

    const mostCommonDisease = Object.entries(diseaseCounts)
      .sort((a, b) => b[1] - a[1])[0];

    return {
      totalScans,
      healthyCount,
      diseaseCount,
      mostCommonDisease: mostCommonDisease ? mostCommonDisease[0] : null,
    };
  }, [history]);

  return {
    history,
    isLoading,
    addToHistory,
    removeFromHistory,
    clearHistory,
    getHistoryItem,
    getStats,
  };
};
