import { useState, useCallback } from 'react';
import { BodyData, CalcResults } from '../types';
import { calculateAll } from '../services/calculatorService';
import { validateBodyData } from '../utils/validators';

export function useBmiCalc() {
  const [data, setData] = useState<BodyData>({
    age: 25,
    weight: 70,
    height: 170,
    gender: 'male',
    activityLevel: 3,
    unit: 'metric',
  });
  const [results, setResults] = useState<CalcResults | null>(null);
  const [error, setError] = useState<string>('');
  const [showResults, setShowResults] = useState(false);

  const updateData = useCallback((partial: Partial<BodyData>) => {
    setError('');
    setShowResults(false);
    setData((prev) => ({ ...prev, ...partial }));
  }, []);

  const calculate = useCallback((): CalcResults | null => {
    const validation = validateBodyData(data);
    if (!validation.valid) {
      setError(validation.message);
      return null;
    }

    const calcResults = calculateAll(data);
    setResults(calcResults);
    setShowResults(true);
    setError('');
    return calcResults;
  }, [data]);

  const reset = useCallback(() => {
    setData({
      age: 25,
      weight: 70,
      height: 170,
      gender: 'male',
      activityLevel: 3,
      unit: 'metric',
    });
    setResults(null);
    setError('');
    setShowResults(false);
  }, []);

  return {
    data,
    results,
    error,
    showResults,
    updateData,
    calculate,
    reset,
  };
}
