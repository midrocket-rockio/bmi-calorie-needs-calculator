export type Gender = 'male' | 'female';
export type UnitSystem = 'metric' | 'imperial';

export interface BodyData {
  age: number;
  weight: number; // kg
  height: number; // cm
  gender: Gender;
  activityLevel: number; // 1-5
  unit: UnitSystem;
}

export interface CalcResults {
  bmi: number;
  bmiCategory: string;
  bmiColor: string;
  bmr: number;
  tdee: number;
  healthyWeightMin: number;
  healthyWeightMax: number;
  weightToLose: number;
  weightToGain: number;
}

export interface CalorieGoals {
  lose: number;
  maintain: number;
  gain: number;
}

export interface HistoryEntry {
  id: string;
  date: string;
  bmi: number;
  bmiCategory: string;
  bmiColor: string;
  bmr: number;
  tdee: number;
  weight: number;
  height: number;
  gender: Gender;
  activityLevel: number;
}

export interface ProgressEntry {
  id: string;
  date: string;
  weight: number;
  bmi?: number;
}
