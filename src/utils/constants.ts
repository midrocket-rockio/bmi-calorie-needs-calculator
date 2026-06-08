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

export interface AppState {
  data: BodyData;
  results: CalcResults | null;
  history: HistoryEntry[];
  progress: ProgressEntry[];
  lastCalcDate: string | null;
  darkMode: boolean;
}

// BMI Categories
export const BMI_CATEGORIES = [
  { max: 16, label: 'Delgadez Severa', color: '#e74c3c' },
  { max: 17, label: 'Delgadez Moderada', color: '#e67e22' },
  { max: 18.5, label: 'Bajo Peso', color: '#f39c12' },
  { max: 25, label: 'Normal', color: '#27ae60' },
  { max: 30, label: 'Sobrepeso', color: '#f39c12' },
  { max: 35, label: 'Obesidad Grado I', color: '#e67e22' },
  { max: 40, label: 'Obesidad Grado II', color: '#e74c3c' },
  { max: Infinity, label: 'Obesidad Grado III', color: '#c0392b' },
];

// BMR Formula: Mifflin-St Jeor
export const BMR_FORMULA = {
  male: (weightKg: number, heightCm: number, age: number): number =>
    10 * weightKg + 6.25 * heightCm - 5 * age + 5,
  female: (weightKg: number, heightCm: number, age: number): number =>
    10 * weightKg + 6.25 * heightCm - 5 * age - 161,
};

// Activity Level Multipliers
export const ACTIVITY_MULTIPLIERS = [1.2, 1.375, 1.55, 1.725, 1.9];

// Activity Level Descriptions
export const ACTIVITY_LEVELS = [
  { value: 1, label: 'Sedentario', desc: 'Poco o nada de ejercicio' },
  { value: 2, label: 'Ligero', desc: '1-3 días/semana' },
  { value: 3, label: 'Moderado', desc: '3-5 días/semana' },
  { value: 4, label: 'Activo', desc: '6-7 días/semana' },
  { value: 5, label: 'Muy Activo', desc: 'Atleta / trabajo físico' },
];

// Calorie Goals
export const CALORIE_ADJUSTMENTS = {
  lose: -500,
  maintain: 0,
  gain: 500,
};

// Healthy BMI range
export const HEALTHY_BMI_MIN = 18.5;
export const HEALTHY_BMI_MAX = 24.9;

// Default data
export const DEFAULT_BODY_DATA: BodyData = {
  age: 25,
  weight: 70,
  height: 170,
  gender: 'male',
  activityLevel: 3,
  unit: 'metric',
};

// Theme colors
export const COLORS = {
  primary: '#4a90d9',
  primaryDark: '#2980b9',
  background: '#0f0f1a',
  cardBg: '#1a1a2e',
  cardBorder: '#2a2a3e',
  text: '#ffffff',
  textSecondary: '#888888',
  textMuted: '#666666',
  accent: '#e74c3c',
  success: '#27ae60',
  warning: '#f39c12',
  danger: '#c0392b',
};
