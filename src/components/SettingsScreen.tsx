import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { useCalorieStore } from '../../stores/calorieStore';
import { useProgress } from '../../hooks/useProgress';
import { clearAllData } from '../../services/storageService';
import { COLORS } from '../../utils/constants';

export default function SettingsScreen({ onNavigate }: { onNavigate?: (screen: string) => void }) {
  const data = useCalorieStore((s) => s.data);
  const setData = useCalorieStore((s) => s.setData);
  const reset = useCalorieStore((s) => s.reset);
  const { clearAll } = useProgress();
  const [darkMode, setDarkMode] = useState(true);

  const handleClearData = () => {
    Alert.alert(
      'Borrar Datos',
      '¿Estás seguro de que deseas borrar todos los datos? Esta acción no se puede deshacer.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Borrar',
          style: 'destructive',
          onPress: () => {
            clearAll();
            clearAllData();
            reset();
          },
        },
      ]
    );
  };

  const SettingRow = ({
    icon,
    label,
    value,
    onPress,
  }: {
    icon: string;
    label: string;
    value?: string;
    onPress?: () => void;
  }) => (
    <TouchableOpacity style={styles.settingRow} onPress={onPress}>
      <View style={styles.settingLeft}>
        <Text style={styles.settingIcon}>{icon}</Text>
        <Text style={styles.settingLabel}>{label}</Text>
      </View>
      <View style={styles.settingRight}>
        {value && <Text style={styles.settingValue}>{value}</Text>}
        <Text style={styles.settingChevron}>›</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>⚙️ Configuración</Text>

      {/* Units Section */}
      <Text style={styles.sectionTitle}>Unidades</Text>
      <View style={styles.card}>
        <SettingRow
          icon="📏"
          label="Sistema de Unidades"
          value={data.unit === 'metric' ? 'Métrico (kg, cm)' : 'Imperial (lbs, in)'}
          onPress={() => {
            setData({
              unit: data.unit === 'metric' ? 'imperial' : 'metric',
            });
          }}
        />
        <SettingRow
          icon="👤"
          label="Género"
          value={data.gender === 'male' ? 'Masculino' : 'Femenino'}
          onPress={() => {
            setData({
              gender: data.gender === 'male' ? 'female' : 'male',
            });
          }}
        />
      </View>

      {/* Display Section */}
      <Text style={styles.sectionTitle}>Apariencia</Text>
      <View style={styles.card}>
        <TouchableOpacity
          style={styles.settingRow}
          onPress={() => setDarkMode(!darkMode)}
        >
          <View style={styles.settingLeft}>
            <Text style={styles.settingIcon}>🌙</Text>
            <Text style={styles.settingLabel}>Modo Oscuro</Text>
          </View>
          <View style={[styles.toggle, darkMode && styles.toggleActive]}>
            <View style={[styles.toggleDot, darkMode && styles.toggleDotActive]} />
          </View>
        </TouchableOpacity>
      </View>

      {/* Data Section */}
      <Text style={styles.sectionTitle}>Datos</Text>
      <View style={styles.card}>
        <SettingRow
          icon="🔄"
          label="Restablecer Calculadora"
          onPress={() => {
            Alert.alert(
              'Restablecer',
              '¿Restablecer los valores de la calculadora?',
              [
                { text: 'Cancelar', style: 'cancel' },
                {
                  text: 'Restablecer',
                  style: 'destructive',
                  onPress: () => reset(),
                },
              ]
            );
          }}
        />
        <SettingRow
          icon="🗑️"
          label="Borrar Todos los Datos"
          value=""
          onPress={handleClearData}
        />
      </View>

      {/* Navigation Section */}
      <Text style={styles.sectionTitle}>Navegación</Text>
      <View style={styles.card}>
        {onNavigate && (
          <>
            <SettingRow
              icon="📐"
              label="Calculadora IMC"
              onPress={() => onNavigate('bmiCalc')}
            />
            <SettingRow
              icon="🔥"
              label="Calculadora Calórica"
              onPress={() => onNavigate('calorieCalc')}
            />
            <SettingRow
              icon="🥗"
              label="Plan Dietético"
              onPress={() => onNavigate('dietPlan')}
            />
            <SettingRow
              icon="📊"
              label="Seguimiento"
              onPress={() => onNavigate('progress')}
            />
            <SettingRow
              icon="📋"
              label="Historial"
              onPress={() => onNavigate('history')}
            />
          </>
        )}
      </View>

      {/* About */}
      <View style={styles.aboutCard}>
        <Text style={styles.aboutTitle}>BMI & Calorie Calculator</Text>
        <Text style={styles.aboutVersion}>Versión 1.0.0</Text>
        <Text style={styles.aboutDesc}>
          Calcula tu IMC, calorías diarias y sigue tu progreso de salud.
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
  sectionTitle: {
    fontSize: 14,
    color: '#888',
    textTransform: 'uppercase' as const,
    letterSpacing: 1,
    marginBottom: 8,
    marginTop: 16,
  },
  card: {
    backgroundColor: '#2a2a3e',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 8,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a4e',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingIcon: {
    fontSize: 20,
  },
  settingLabel: {
    fontSize: 15,
    color: '#fff',
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  settingValue: {
    fontSize: 14,
    color: '#888',
  },
  settingChevron: {
    fontSize: 20,
    color: '#555',
  },
  toggle: {
    width: 50,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#3a3a4e',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleActive: {
    backgroundColor: '#4a90d9',
  },
  toggleDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  toggleDotActive: {
    alignSelf: 'flex-end',
  },
  aboutCard: {
    backgroundColor: '#2a2a3e',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 20,
  },
  aboutTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  aboutVersion: {
    fontSize: 13,
    color: '#888',
    marginBottom: 8,
  },
  aboutDesc: {
    fontSize: 13,
    color: '#aaa',
    textAlign: 'center',
    lineHeight: 20,
  },
});
