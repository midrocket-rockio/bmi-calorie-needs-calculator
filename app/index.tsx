import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import HomeScreen from '../src/components/HomeScreen';
import BMICalculator from '../src/components/BMICalculator';
import CalorieCalculator from '../src/components/CalorieCalculator';
import DietPlan from '../src/components/DietPlan';
import ProgressTracker from '../src/components/ProgressTracker';
import HistoryScreen from '../src/components/HistoryScreen';
import SettingsScreen from '../src/components/SettingsScreen';
import UnitConverter from '../src/components/UnitConverter';
import { useBmiCalc } from '../src/hooks/useBmiCalc';
import { useCalorieCalc } from '../src/hooks/useCalorieCalc';
import { COLORS } from '../src/utils/constants';

const { width } = Dimensions.get('window');

type TabScreen =
  | 'home'
  | 'bmiCalc'
  | 'calorieCalc'
  | 'dietPlan'
  | 'progress'
  | 'history'
  | 'converter'
  | 'settings';

const TABS: { key: TabScreen; label: string; icon: string }[] = [
  { key: 'home', label: 'Inicio', icon: '🏠' },
  { key: 'bmiCalc', label: 'IMC', icon: '📐' },
  { key: 'calorieCalc', label: 'Calorías', icon: '🔥' },
  { key: 'dietPlan', label: 'Dieta', icon: '🥗' },
  { key: 'progress', label: 'Progreso', icon: '📊' },
  { key: 'history', label: 'Historial', icon: '📋' },
  { key: 'converter', label: 'Conversor', icon: '🔄' },
  { key: 'settings', label: 'Ajustes', icon: '⚙️' },
];

export default function MainScreen() {
  const [activeTab, setActiveTab] = useState<TabScreen>('home');
  const { results: bmiResults } = useBmiCalc();
  const { results: calorieResults, calorieGoals } = useCalorieCalc();

  const handleNavigate = (screen: TabScreen) => {
    setActiveTab(screen);
  };

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen onNavigate={handleNavigate} />;
      case 'bmiCalc':
        return <BMICalculator onNavigate={handleNavigate} />;
      case 'calorieCalc':
        return <CalorieCalculator onNavigate={handleNavigate} />;
      case 'dietPlan':
        if (bmiResults && calorieGoals) {
          return <DietPlan results={bmiResults} calorieGoals={calorieGoals} unit="metric" />;
        }
        return (
          <View style={styles.placeholderContainer}>
            <Text style={styles.placeholderEmoji}>🥗</Text>
            <Text style={styles.placeholderText}>
              Calcula tu IMC primero para ver el plan dietético
            </Text>
            <TouchableOpacity
              style={styles.placeholderButton}
              onPress={() => handleNavigate('bmiCalc')}
            >
              <Text style={styles.placeholderButtonText}>Ir a Calculadora</Text>
            </TouchableOpacity>
          </View>
        );
      case 'progress':
        return <ProgressTracker />;
      case 'history':
        return <HistoryScreen onNavigate={handleNavigate} />;
      case 'converter':
        return <UnitConverter />;
      case 'settings':
        return <SettingsScreen onNavigate={handleNavigate} />;
      default:
        return <HomeScreen onNavigate={handleNavigate} />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.contentArea}>{renderScreen()}</View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[
              styles.tabButton,
              activeTab === tab.key && styles.tabButtonActive,
            ]}
            onPress={() => handleNavigate(tab.key)}
          >
            <Text style={[styles.tabIcon, activeTab === tab.key && styles.tabIconActive]}>
              {tab.icon}
            </Text>
            <Text
              style={[
                styles.tabLabel,
                activeTab === tab.key && styles.tabLabelActive,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f1a',
  },
  contentArea: {
    flex: 1,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#1a1a2e',
    borderTopWidth: 1,
    borderTopColor: '#2a2a3e',
    paddingHorizontal: 4,
    paddingBottom: 8,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 2,
    borderRadius: 12,
  },
  tabButtonActive: {
    backgroundColor: '#2a2a3e',
  },
  tabIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  tabIconActive: {
    transform: [{ scale: 1.1 }],
  },
  tabLabel: {
    fontSize: 9,
    color: '#888',
  },
  tabLabelActive: {
    color: '#4a90d9',
    fontWeight: '600',
  },
  placeholderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  placeholderEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  placeholderText: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 24,
  },
  placeholderButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    backgroundColor: '#4a90d9',
  },
  placeholderButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
