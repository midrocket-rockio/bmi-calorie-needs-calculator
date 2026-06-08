import {
  BodyData,
  CalcResults,
  CalorieGoals,
  ACTIVITY_MULTIPLIERS,
  BMR_FORMULA,
  HEALTHY_BMI_MIN,
  HEALTHY_BMI_MAX,
  BMI_CATEGORIES,
  CALORIE_ADJUSTMENTS,
} from '../utils/constants';

export function calculateBMI(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100;
  return Math.round((weightKg / (heightM * heightM)) * 10) / 10;
}

export function getBMICategory(bmi: number): { label: string; color: string } {
  for (const cat of BMI_CATEGORIES) {
    if (bmi < cat.max) return { label: cat.label, color: cat.color };
  }
  return { label: 'Obesidad Grado III', color: '#c0392b' };
}

export function calculateBMR(data: BodyData): number {
  const weightKg = data.unit === 'imperial' ? data.weight * 0.453592 : data.weight;
  const heightCm = data.unit === 'imperial' ? data.height * 2.54 : data.height;

  if (data.gender === 'male') {
    return Math.round(BMR_FORMULA.male(weightKg, heightCm, data.age));
  }
  return Math.round(BMR_FORMULA.female(weightKg, heightCm, data.age));
}

export function calculateTDEE(bmr: number, activityLevel: number): number {
  const multiplier = ACTIVITY_MULTIPLIERS[activityLevel - 1] || 1.55;
  return Math.round(bmr * multiplier);
}

export function calculateHealthyWeightRange(heightCm: number): { min: number; max: number } {
  const heightM = heightCm / 100;
  return {
    min: Math.round((HEALTHY_BMI_MIN * heightM * heightM) * 10) / 10,
    max: Math.round((HEALTHY_BMI_MAX * heightM * heightM) * 10) / 10,
  };
}

export function calculateWeightAdjustment(currentWeightKg: number, healthyMin: number, healthyMax: number): { lose: number; gain: number } {
  return {
    lose: currentWeightKg > healthyMax ? Math.round((currentWeightKg - healthyMax) * 10) / 10 : 0,
    gain: currentWeightKg < healthyMin ? Math.round((healthyMin - currentWeightKg) * 10) / 10 : 0,
  };
}

export function calculateCalorieGoals(tdee: number): CalorieGoals {
  return {
    lose: Math.round(tdee + CALORIE_ADJUSTMENTS.lose),
    maintain: tdee,
    gain: Math.round(tdee + CALORIE_ADJUSTMENTS.gain),
  };
}

export function calculateAll(data: BodyData): CalcResults {
  let weightKg = data.unit === 'imperial' ? data.weight * 0.453592 : data.weight;
  let heightCm = data.unit === 'imperial' ? data.height * 2.54 : data.height;

  const bmi = calculateBMI(weightKg, heightCm);
  const { label: bmiCategory, color: bmiColor } = getBMICategory(bmi);
  const bmr = calculateBMR(data);
  const tdee = calculateTDEE(bmr, data.activityLevel);
  const { min: healthyWeightMin, max: healthyWeightMax } = calculateHealthyWeightRange(heightCm);
  const { lose: weightToLose, gain: weightToGain } = calculateWeightAdjustment(weightKg, healthyWeightMin, healthyWeightMax);

  return {
    bmi,
    bmiCategory,
    bmiColor,
    bmr,
    tdee,
    healthyWeightMin,
    healthyWeightMax,
    weightToLose,
    weightToGain,
  };
}

export function convertWeight(weight: number, fromUnit: 'metric' | 'imperial', toUnit: 'metric' | 'imperial'): number {
  if (fromUnit === toUnit) return weight;
  if (fromUnit === 'metric' && toUnit === 'imperial') return Math.round(weight * 2.20462 * 10) / 10;
  return Math.round(weight * 0.453592 * 10) / 10;
}

export function convertHeight(height: number, fromUnit: 'metric' | 'imperial', toUnit: 'metric' | 'imperial'): number {
  if (fromUnit === toUnit) return height;
  if (fromUnit === 'metric' && toUnit === 'imperial') return Math.round(height * 0.393701 * 10) / 10;
  return Math.round(height * 2.54 * 10) / 10;
}
