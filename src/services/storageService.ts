import { HistoryEntry, ProgressEntry } from '../types';

const HISTORY_KEY = 'bmi_history';
const PROGRESS_KEY = 'bmi_progress';

export function saveHistory(entries: HistoryEntry[]): void {
  try {
    const json = JSON.stringify(entries);
    if (typeof global !== 'undefined' && (global as any).localStorage) {
      (global as any).localStorage.setItem(HISTORY_KEY, json);
    }
  } catch (error) {
    console.error('Failed to save history:', error);
  }
}

export function loadHistory(): HistoryEntry[] {
  try {
    if (typeof global !== 'undefined' && (global as any).localStorage) {
      const json = (global as any).localStorage.getItem(HISTORY_KEY);
      return json ? JSON.parse(json) : [];
    }
  } catch (error) {
    console.error('Failed to load history:', error);
  }
  return [];
}

export function saveProgress(entries: ProgressEntry[]): void {
  try {
    const json = JSON.stringify(entries);
    if (typeof global !== 'undefined' && (global as any).localStorage) {
      (global as any).localStorage.setItem(PROGRESS_KEY, json);
    }
  } catch (error) {
    console.error('Failed to save progress:', error);
  }
}

export function loadProgress(): ProgressEntry[] {
  try {
    if (typeof global !== 'undefined' && (global as any).localStorage) {
      const json = (global as any).localStorage.getItem(PROGRESS_KEY);
      return json ? JSON.parse(json) : [];
    }
  } catch (error) {
    console.error('Failed to load progress:', error);
  }
  return [];
}

export function clearAllData(): void {
  try {
    if (typeof global !== 'undefined' && (global as any).localStorage) {
      (global as any).localStorage.removeItem(HISTORY_KEY);
      (global as any).localStorage.removeItem(PROGRESS_KEY);
    }
  } catch (error) {
    console.error('Failed to clear data:', error);
  }
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}
