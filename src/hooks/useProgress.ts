import { useState, useCallback, useMemo } from 'react';
import { ProgressEntry, HistoryEntry } from '../types';
import { saveProgress, loadProgress, saveHistory, loadHistory } from '../services/storageService';

export function useProgress() {
  const [progress, setProgress] = useState<ProgressEntry[]>(() => loadProgress());
  const [history, setHistory] = useState<HistoryEntry[]>(() => loadHistory());

  const addProgressEntry = useCallback((weight: number, bmi?: number): ProgressEntry => {
    const entry: ProgressEntry = {
      id: Date.now().toString(36) + Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      weight,
      bmi,
    };
    setProgress((prev) => {
      const updated = [entry, ...prev].slice(0, 100);
      saveProgress(updated);
      return updated;
    });
    return entry;
  }, []);

  const addHistoryEntry = useCallback((entry: Omit<HistoryEntry, 'id' | 'date'>): HistoryEntry => {
    const fullEntry: HistoryEntry = {
      ...entry,
      id: Date.now().toString(36) + Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0],
    };
    setHistory((prev) => {
      const updated = [fullEntry, ...prev].slice(0, 50);
      saveHistory(updated);
      return updated;
    });
    return fullEntry;
  }, []);

  const removeProgressEntry = useCallback((id: string) => {
    setProgress((prev) => {
      const updated = prev.filter((e) => e.id !== id);
      saveProgress(updated);
      return updated;
    });
  }, []);

  const removeHistoryEntry = useCallback((id: string) => {
    setHistory((prev) => {
      const updated = prev.filter((e) => e.id !== id);
      saveHistory(updated);
      return updated;
    });
  }, []);

  const clearAll = useCallback(() => {
    setProgress([]);
    setHistory([]);
    saveProgress([]);
    saveHistory([]);
  }, []);

  const latestEntry = useMemo(() => progress[0] || null, [progress]);

  const weightTrend = useMemo(() => {
    if (progress.length < 2) return null;
    const recent = progress.slice(0, 7).reverse();
    const first = recent[0].weight;
    const last = recent[recent.length - 1].weight;
    const diff = last - first;
    return {
      direction: diff < 0 ? 'down' : diff > 0 ? 'up' : 'flat',
      change: Math.round(diff * 10) / 10,
      period: `${recent.length} entradas`,
    };
  }, [progress]);

  return {
    progress,
    history,
    latestEntry,
    weightTrend,
    addProgressEntry,
    addHistoryEntry,
    removeProgressEntry,
    removeHistoryEntry,
    clearAll,
  };
}
