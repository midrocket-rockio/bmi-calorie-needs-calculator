import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useCalorieCalc } from '../../hooks/useCalorieCalc';
import { ACTIVITY_LEVELS } from '../../utils/constants';
import { COLORS } from '../../utils/constants';

export default function CalorieCalculator({ onNavigate }: { onNavigate?: (screen: string) => void }) {
  const { data, results, calorieGoals, error, updateData, calculate, reset } = useCalorieCalc();
  const [inputErrors, setInputErrors] = useState<Record<string, string>>({});

  const handleCalculate = () => {
    const calcResults = calculate();
    if (!calcResults) {
      const errs: Record<string, string> = {};
      if (data.age <= 0 || data.age < 10 || data.age > 120) errs.age = 'Edad inválida';
      if (data.weight <= 0) errs.weight = 'Peso inválido';
      if (data.height <= 0) errs.height = 'Altura inválida';
      setInputErrors(errs);
    }
  };

  const calorieGoalItems = calorieGoals
    ? [
        { label: 'Perder peso', cal: calorieGoals.lose, color: '#e74c3c', emoji: '📉' },
        { label: 'Mantener peso', cal: calorieGoals.maintain, color: '#4a90d9', emoji: '⚖️' },
        { label: 'Ganar masa', cal: calorieGoals.gain, color: '#27ae60', emoji: '📈' },
      ]
    : [];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>🔥 Calculadora Calórica</Text>

      {/* Unit Toggle */}
      <View style={styles.row}>
        {(['metric', 'imperial'] as const).map((unit) => (
          <TouchableOpacity
            key={unit}
            style={[styles.unitButton, data.unit === unit && styles.unitButtonActive]}
            onPress={() => updateData({ unit })}
          >
            <Text style={[styles.unitButtonText, data.unit === unit && styles.unitButtonTextActive]}>
              {unit === 'metric' ? '🇪🇺 Métrico' : '🇺🇸 Imperial'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Gender */}
      <Text style={styles.label}>Género</Text>
      <View style={styles.row}>
        {(['male', 'female'] as const).map((g) => (
          <TouchableOpacity
            key={g}
            style={[styles.genderButton, data.gender === g && styles.genderButtonActive]}
            onPress={() => updateData({ gender: g })}
          >
            <Text style={[styles.genderButtonText, data.gender === g && styles.genderButtonTextActive]}>
              {g === 'male' ? '👨 Hombre' : '👩 Mujer'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Age */}
      <Text style={styles.label}>Edad</Text>
      <TextInput
        style={[styles.input, inputErrors.age && styles.inputError]}
        value={data.age.toString()}
        onChangeText={(v) => updateData({ age: parseInt(v) || 0 })}
        keyboardType="number-pad"
        placeholder="25"
      />
      {inputErrors.age ? <Text style={styles.errorText}>{inputErrors.age}</Text> : null}

      {/* Weight */}
      <Text style={styles.label}>
        Peso ({data.unit === 'metric' ? 'kg' : 'lbs'})
      </Text>
      <TextInput
        style={[styles.input, inputErrors.weight && styles.inputError]}
        value={data.weight.toString()}
        onChangeText={(v) => updateData({ weight: parseFloat(v) || 0 })}
        keyboardType="decimal-pad"
        placeholder={data.unit === 'metric' ? '70' : '154'}
      />
      {inputErrors.weight ? <Text style={styles.errorText}>{inputErrors.weight}</Text> : null}

      {/* Height */}
      <Text style={styles.label}>
        Altura ({data.unit === 'metric' ? 'cm' : 'in'})
      </Text>
      <TextInput
        style={[styles.input, inputErrors.height && styles.inputError]}
        value={data.height.toString()}
        onChangeText={(v) => updateData({ height: parseFloat(v) || 0 })}
        keyboardType="decimal-pad"
        placeholder={data.unit === 'metric' ? '170' : '67'}
      />
      {inputErrors.height ? <Text style={styles.errorText}>{inputErrors.height}</Text> : null}

      {/* Activity Level */}
      <Text style={styles.label}>Nivel de Actividad</Text>
      {ACTIVITY_LEVELS.map((level) => (
        <TouchableOpacity
          key={level.value}
          style={[
            styles.activityButton,
            data.activityLevel === level.value && styles.activityButtonActive,
          ]}
          onPress={() => updateData({ activityLevel: level.value })}
        >
          <View style={styles.activityContent}>
            <Text style={styles.activityLabel}>{level.label}</Text>
            <Text style={styles.activityDesc}>{level.desc}</Text>
          </View>
          {data.activityLevel === level.value && (
            <View style={styles.activityCheck} />
          )}
        </TouchableOpacity>
      ))}

      {/* Error */}
      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      {/* Calculate Button */}
      <TouchableOpacity style={styles.calculateButton} onPress={handleCalculate}>
        <Text style={styles.calculateButtonText}>🧮 Calcular Calorías</Text>
      </TouchableOpacity>

      {/* Results */}
      {results && (
        <View style={styles.resultsContainer}>
          <Text style={styles.resultsTitle}>📊 Resultados</Text>

          {/* BMR & TDEE */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={[styles.statValue, { color: '#e74c3c' }]}>{results.bmr}</Text>
              <Text style={styles.statLabel}>BMR (cal/día)</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statValue, { color: '#27ae60' }]}>{results.tdee}</Text>
              <Text style={styles.statLabel}>TDEE (cal/día)</Text>
            </View>
          </View>

          {/* Calorie Goals */}
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>🎯 Metas Calóricas</Text>
            {calorieGoalItems.map((goal) => (
              <View key={goal.label} style={styles.goalRow}>
                <Text style={styles.goalEmoji}>{goal.emoji}</Text>
                <Text style={styles.goalLabel}>{goal.label}</Text>
                <Text style={[styles.goalCal, { color: goal.color }]}>
                  {goal.cal} cal
                </Text>
              </View>
            ))}
          </View>

          {/* Healthy Weight */}
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>⚖️ Peso Saludable</Text>
            <Text style={styles.infoText}>
              Rango IMC 18.5-24.9:{' '}
              <Text style={styles.infoValue}>
                {results.healthyWeightMin} - {results.healthyWeightMax} kg
              </Text>
            </Text>
            {results.weightToLose > 0 && (
              <Text style={styles.infoTextDanger}>
                Para alcanzar peso saludable: -{results.weightToLose} kg
              </Text>
            )}
            {results.weightToGain > 0 && (
              <Text style={styles.infoTextSuccess}>
                Para alcanzar peso saludable: +{results.weightToGain} kg
              </Text>
            )}
          </View>

          {/* Action Buttons */}
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.saveButton} onPress={reset}>
              <Text style={styles.saveButtonText}>🔄 Nuevo</Text>
            </TouchableOpacity>
            {onNavigate && (
              <TouchableOpacity
                style={styles.navButton}
                onPress={() => onNavigate('dietPlan')}
              >
                <Text style={styles.navButtonText}>🥗 Plan Dietético</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}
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
  row: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  unitButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#2a2a3e',
    alignItems: 'center',
  },
  unitButtonActive: {
    backgroundColor: '#4a90d9',
  },
  unitButtonText: {
    color: '#fff',
    fontSize: 14,
  },
  unitButtonTextActive: {
    fontWeight: '700',
  },
  genderButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#2a2a3e',
    alignItems: 'center',
  },
  genderButtonActive: {
    backgroundColor: '#4a90d9',
  },
  genderButtonText: {
    color: '#fff',
    fontSize: 14,
  },
  genderButtonTextActive: {
    fontWeight: '700',
  },
  label: {
    fontSize: 13,
    color: '#aaa',
    marginBottom: 4,
    marginTop: 8,
  },
  input: {
    width: '100%',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#3a3a4e',
    backgroundColor: '#2a2a3e',
    color: '#fff',
    fontSize: 16,
    marginBottom: 8,
  },
  inputError: {
    borderColor: '#e74c3c',
  },
  errorText: {
    color: '#e74c3c',
    fontSize: 12,
    marginBottom: 8,
  },
  activityButton: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#3a3a4e',
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  activityButtonActive: {
    borderColor: '#4a90d9',
    backgroundColor: '#4a90d922',
  },
  activityContent: {
    flex: 1,
  },
  activityLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  activityDesc: {
    fontSize: 12,
    color: '#888',
  },
  activityCheck: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#4a90d9',
    marginLeft: 8,
  },
  calculateButton: {
    width: '100%',
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#4a90d9',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 8,
  },
  calculateButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  resultsContainer: {
    marginTop: 24,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#2a2a3e',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 11,
    color: '#888',
    marginTop: 4,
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
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#aaa',
  },
  infoValue: {
    color: '#fff',
    fontWeight: '600',
  },
  infoTextDanger: {
    fontSize: 13,
    color: '#e74c3c',
    marginTop: 4,
  },
  infoTextSuccess: {
    fontSize: 13,
    color: '#27ae60',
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
  goalEmoji: {
    fontSize: 16,
  },
  goalLabel: {
    fontSize: 13,
    color: '#aaa',
    flex: 1,
  },
  goalCal: {
    fontSize: 15,
    fontWeight: '600',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 8,
  },
  saveButton: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#4a90d9',
    backgroundColor: 'transparent',
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#4a90d9',
    fontSize: 14,
  },
  navButton: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#4a90d9',
    alignItems: 'center',
  },
  navButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
