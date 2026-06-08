import { Gender, BodyData } from '../types';

export function validateAge(age: number): { valid: boolean; message: string } {
  if (age <= 0) return { valid: false, message: 'Edad inválida' };
  if (age < 10) return { valid: false, message: 'Edad mínima: 10 años' };
  if (age > 120) return { valid: false, message: 'Edad máxima: 120 años' };
  return { valid: true, message: '' };
}

export function validateWeight(weight: number, unit: 'metric' | 'imperial'): { valid: boolean; message: string } {
  if (weight <= 0) return { valid: false, message: 'Peso inválido' };
  if (unit === 'metric' && weight > 500) return { valid: false, message: 'Peso máximo: 500 kg' };
  if (unit === 'imperial' && weight > 1100) return { valid: false, message: 'Peso máximo: 1100 lbs' };
  return { valid: true, message: '' };
}

export function validateHeight(height: number, unit: 'metric' | 'imperial'): { valid: boolean; message: string } {
  if (height <= 0) return { valid: false, message: 'Altura inválida' };
  if (unit === 'metric' && height > 300) return { valid: false, message: 'Altura máxima: 300 cm' };
  if (unit === 'imperial' && height > 120) return { valid: false, message: 'Altura máxima: 120 in' };
  return { valid: true, message: '' };
}

export function validateGender(gender: Gender | null): { valid: boolean; message: string } {
  if (!gender) return { valid: false, message: 'Seleccione género' };
  return { valid: true, message: '' };
}

export function validateActivityLevel(level: number): { valid: boolean; message: string } {
  if (level < 1 || level > 5) return { valid: false, message: 'Nivel de actividad inválido' };
  return { valid: true, message: '' };
}

export function validateBodyData(data: BodyData): { valid: boolean; message: string } {
  const ageCheck = validateAge(data.age);
  if (!ageCheck.valid) return ageCheck;

  const weightCheck = validateWeight(data.weight, data.unit);
  if (!weightCheck.valid) return weightCheck;

  const heightCheck = validateHeight(data.height, data.unit);
  if (!heightCheck.valid) return heightCheck;

  const genderCheck = validateGender(data.gender);
  if (!genderCheck.valid) return genderCheck;

  const activityCheck = validateActivityLevel(data.activityLevel);
  if (!activityCheck.valid) return activityCheck;

  return { valid: true, message: '' };
}

export function formatNumber(num: number, decimals: number = 1): string {
  return num.toFixed(decimals);
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
