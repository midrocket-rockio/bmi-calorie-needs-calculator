import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { CalcResults, CalorieGoals } from '../../types';

interface DietPlanProps {
  results: CalcResults;
  calorieGoals: CalorieGoals;
  unit: 'metric' | 'imperial';
}

export default function DietPlan({ results, calorieGoals, unit }: DietPlanProps) {
  const weightUnit = unit === 'metric' ? 'kg' : 'lbs';

  const getDietAdvice = () => {
    if (results.bmi < 18.5) {
      return {
        category: 'Bajo Peso',
        emoji: '📈',
        color: '#f39c12',
        tips: [
          'Consume más calorías de las que quemas',
          'Prioriza alimentos ricos en nutrientes',
          'Incluye proteínas en cada comida',
          'Realiza 5-6 comidas al día',
          'Incluye frutos secos y aguacate',
        ],
        macro: { protein: '20%', carbs: '50%', fat: '30%' },
      };
    } else if (results.bmi < 25) {
      return {
        category: 'Peso Normal',
        emoji: '⚖️',
        color: '#27ae60',
        tips: [
          'Mantén un balance calórico equilibrado',
          'Varía tu dieta con frutas y verduras',
          'Consume proteína magra diariamente',
          'Hidratación: 2-3 litros de agua al día',
          'Ejercicio regular 3-5 veces por semana',
        ],
        macro: { protein: '25%', carbs: '45%', fat: '30%' },
      };
    } else if (results.bmi < 30) {
      return {
        category: 'Sobrepeso',
        emoji: '📉',
        color: '#e67e22',
        tips: [
          'Reduce 300-500 calorías diarias',
          'Aumenta el consumo de fibra',
          'Reduce alimentos procesados',
          'Prioriza proteínas y vegetales',
          'Caminar 30 min diarios',
        ],
        macro: { protein: '30%', carbs: '40%', fat: '30%' },
      };
    } else {
      return {
        category: 'Obesidad',
        emoji: '⚠️',
        color: '#e74c3c',
        tips: [
          'Consulta con un nutricionista',
          'Reduce porciones gradualmente',
          'Elimina bebidas azucaradas',
          'Aumenta consumo de vegetales',
          'Inicia con ejercicio de bajo impacto',
        ],
        macro: { protein: '35%', carbs: '35%', fat: '30%' },
      };
    }
  };

  const advice = getDietAdvice();

  const mealPlan = [
    { meal: 'Desayuno', time: '7:00 AM', suggestion: results.bmi < 18.5 ? 'Avena con frutos secos y plátano' : 'Huevos con tostada integral' },
    { meal: 'Media mañana', time: '10:00 AM', suggestion: 'Fruta y yogur natural' },
    { meal: 'Almuerzo', time: '1:00 PM', suggestion: results.bmi >= 25 ? 'Pollo con ensalada grande' : 'Arroz con pescado y verduras' },
    { meal: 'Merienda', time: '4:00 PM', suggestion: 'Frutos secos o batido proteico' },
    { meal: 'Cena', time: '7:30 PM', suggestion: 'Sopa de verduras con proteína magra' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>🥗 Plan Dietético</Text>

      {/* BMI Category Card */}
      <View style={[styles.categoryCard, { borderColor: advice.color }]}>
        <Text style={styles.categoryEmoji}>{advice.emoji}</Text>
        <Text style={[styles.categoryLabel, { color: advice.color }]}>
          {advice.category}
        </Text>
        <Text style={styles.categoryValue}>IMC: {results.bmi}</Text>
      </View>

      {/* Macro Split */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>📊 Distribución de Macronutrientes</Text>
        <View style={styles.macroRow}>
          <View style={styles.macroItem}>
            <Text style={styles.macroValue}>P: {advice.macro.protein}</Text>
            <Text style={styles.macroLabel}>Proteína</Text>
          </View>
          <View style={styles.macroItem}>
            <Text style={styles.macroValue}>C: {advice.macro.carbs}</Text>
            <Text style={styles.macroLabel}>Carbos</Text>
          </View>
          <View style={styles.macroItem}>
            <Text style={styles.macroValue}>G: {advice.macro.fat}</Text>
            <Text style={styles.macroLabel}>Grasa</Text>
          </View>
        </View>
      </View>

      {/* Calorie Targets */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>🎯 Calorías Diarias Recomendadas</Text>
        <View style={styles.goalRow}>
          <Text style={styles.goalLabel}>📉 Perder peso</Text>
          <Text style={[styles.goalCal, { color: '#e74c3c' }]}>{calorieGoals.lose} cal</Text>
        </View>
        <View style={styles.goalRow}>
          <Text style={styles.goalLabel}>⚖️ Mantener peso</Text>
          <Text style={[styles.goalCal, { color: '#4a90d9' }]}>{calorieGoals.maintain} cal</Text>
        </View>
        <View style={styles.goalRow}>
          <Text style={styles.goalLabel}>📈 Ganar masa</Text>
          <Text style={[styles.goalCal, { color: '#27ae60' }]}>{calorieGoals.gain} cal</Text>
        </View>
      </View>

      {/* Tips */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>💡 Recomendaciones</Text>
        {advice.tips.map((tip, i) => (
          <View key={i} style={styles.tipRow}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipText}>{tip}</Text>
          </View>
        ))}
      </View>

      {/* Meal Plan */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>🍽️ Plan de Comidas</Text>
        {mealPlan.map((item, i) => (
          <View key={i} style={styles.mealRow}>
            <View style={styles.mealTime}>
              <Text style={styles.mealName}>{item.meal}</Text>
              <Text style={styles.mealHour}>{item.time}</Text>
            </View>
            <Text style={styles.mealSuggestion}>{item.suggestion}</Text>
          </View>
        ))}
      </View>

      {/* Healthy Weight */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>⚖️ Peso Saludable</Text>
        <Text style={styles.infoText}>
          Rango: <Text style={styles.infoValue}>
            {results.healthyWeightMin} - {results.healthyWeightMax} {weightUnit}
          </Text>
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f1a',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  categoryCard: {
    backgroundColor: '#2a2a3e',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 2,
  },
  categoryEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  categoryLabel: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  categoryValue: {
    fontSize: 16,
    color: '#888',
  },
  infoCard: {
    backgroundColor: '#2a2a3e',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 12,
  },
  macroRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  macroItem: {
    alignItems: 'center',
  },
  macroValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4a90d9',
  },
  macroLabel: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  goalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a4e',
  },
  goalLabel: {
    fontSize: 14,
    color: '#aaa',
  },
  goalCal: {
    fontSize: 15,
    fontWeight: '600',
  },
  tipRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  tipBullet: {
    color: '#4a90d9',
    fontSize: 16,
    marginRight: 8,
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    color: '#aaa',
  },
  mealRow: {
    flexDirection: 'row',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a4e',
  },
  mealTime: {
    width: 90,
  },
  mealName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  mealHour: {
    fontSize: 12,
    color: '#888',
  },
  mealSuggestion: {
    flex: 1,
    fontSize: 13,
    color: '#aaa',
  },
  infoText: {
    fontSize: 14,
    color: '#aaa',
  },
  infoValue: {
    color: '#fff',
    fontWeight: '600',
  },
});
