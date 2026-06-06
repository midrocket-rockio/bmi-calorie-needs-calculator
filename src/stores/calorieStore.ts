import { create } from 'zustand';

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
  bmr: number; // basal metabolic rate
  tdee: number; // total daily energy expenditure
  healthyWeightMin: number;
  healthyWeightMax: number;
  weightToLose: number;
  weightToGain: number;
}

export interface CalorieGoals {
  lose: number; // -500 cal
  maintain: number;
  gain: number; // +500 cal
}

interface CalorieState {
  data: BodyData;
  results: CalcResults | null;
  history: CalcResults[];
  lastCalcDate: string | null;

  setData: (data: Partial<BodyData>) => void;
  calculate: () => CalcResults;
  addHistory: () => void;
  reset: () => void;
  getCalorieGoals: () => CalorieGoals;
}

const defaultData: BodyData = {
  age: 25,
  weight: 70,
  height: 170,
  gender: 'male',
  activityLevel: 3,
  unit: 'metric',
};

export const useCalorieStore = create<CalorieState>((set, get) => ({
  data: { ...defaultData },
  results: null,
  history: [],
  lastCalcDate: null,

  setData: (partial) => {
    set((state) => ({ data: { ...state.data, ...partial } }));
  },

  calculate: () => {
    const state = get();
    const d = state.data;
    let weightKg = d.weight;
    let heightCm = d.height;

    if (d.unit === 'imperial') {
      weightKg = d.weight * 0.453592;
      heightCm = d.height * 2.54;
    }

    // BMI
    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);

    // BMI Category
    let category = '';
    let color = '';
    if (bmi < 16) { category = 'Delgadez Severa'; color = '#e74c3c'; }
    else if (bmi < 17) { category = 'Delgadez Moderada'; color = '#e67e22'; }
    else if (bmi < 18.5) { category = 'Bajo Peso'; color = '#f39c12'; }
    else if (bmi < 25) { category = 'Normal'; color = '#27ae60'; }
    else if (bmi < 30) { category = 'Sobrepeso'; color = '#f39c12'; }
    else if (bmi < 35) { category = 'Obesidad Grado I'; color = '#e67e22'; }
    else if (bmi < 40) { category = 'Obesidad Grado II'; color = '#e74c3c'; }
    else { category = 'Obesidad Grado III'; color = '#c0392b'; }

    // BMR (Mifflin-St Jeor)
    let bmr: number;
    if (d.gender === 'male') {
      bmr = 10 * weightKg + 6.25 * heightCm - 5 * d.age + 5;
    } else {
      bmr = 10 * weightKg + 6.25 * heightCm - 5 * d.age - 161;
    }

    // Activity multipliers
    const multipliers = [1.2, 1.375, 1.55, 1.725, 1.9];
    const tdee = bmr * multipliers[d.activityLevel - 1];

    // Healthy weight range (BMI 18.5 - 24.9)
    const healthyMin = 18.5 * heightM * heightM;
    const healthyMax = 24.9 * heightM * heightM;

    // Weight adjustments
    const weightToLose = weightKg > healthyMax ? weightKg - healthyMax : 0;
    const weightToGain = weightKg < healthyMin ? healthyMin - weightKg : 0;

    const results: CalcResults = {
      bmi: Math.round(bmi * 10) / 10,
      bmiCategory: category,
      bmiColor: color,
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      healthyWeightMin: Math.round(healthyMin * 10) / 10,
      healthyWeightMax: Math.round(healthyMax * 10) / 10,
      weightToLose: Math.round(weightToLose * 10) / 10,
      weightToGain: Math.round(weightToGain * 10) / 10,
    };

    set({ results });
    return results;
  },

  addHistory: () => {
    const state = get();
    if (!state.results) return;
    const today = new Date().toISOString().split('T')[0];
    set({
      history: [state.results, ...state.history].slice(0, 30),
      lastCalcDate: today,
    });
  },

  reset: () => {
    set({ data: { ...defaultData }, results: null, lastCalcDate: null });
  },

  getCalorieGoals: () => {
    const state = get();
    const tdee = state.results?.tdee || 2000;
    return {
      lose: Math.round(tdee - 500),
      maintain: tdee,
      gain: Math.round(tdee + 500),
    };
  },
}));
