import { useState, useCallback, useMemo } from 'react';
import { BodyData, CalcResults, CalorieGoals } from '../types';
import {
  calculateAll,
  calculateCalorieGoals,
} from '../services/calculatorService';
import { validateBodyData } from '../utils/validators';

export function useCalorieCalc() {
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

  const updateData = useCallback((partial: Partial<BodyData>) => {
    setError('');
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
    setError('');
    return calcResults;
  }, [data]);

  const calorieGoals = useMemo((): CalorieGoals | null => {
    if (!results) return null;
    return calculateCalorieGoals(results.tdee);
  }, [results]);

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
  }, []);

  return {
    data,
    results,
    calorieGoals,
    error,
    updateData,
    calculate,
    reset,
  };
}
