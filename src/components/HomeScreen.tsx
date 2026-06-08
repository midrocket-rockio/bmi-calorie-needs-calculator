import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useBmiCalc } from '../../hooks/useBmiCalc';
import { useCalorieCalc } from '../../hooks/useCalorieCalc';
import { useProgress } from '../../hooks/useProgress';
import { COLORS } from '../../utils/constants';

export default function HomeScreen({ onNavigate }: { onNavigate?: (screen: string) => void }) {
  const { results } = useBmiCalc();
  const { results: calorieResults } = useCalorieCalc();
  const { latestEntry, weightTrend } = useProgress();

  const QuickCard = ({
    icon,
    title,
    description,
    onPress,
    color,
  }: {
    icon: string;
    title: string;
    description: string;
    onPress: () => void;
    color: string;
  }) => (
    <TouchableOpacity style={[styles.quickCard, { borderLeftColor: color }]} onPress={onPress}>
      <Text style={styles.quickIcon}>{icon}</Text>
      <View style={styles.quickInfo}>
        <Text style={styles.quickTitle}>{title}</Text>
        <Text style={styles.quickDesc}>{description}</Text>
      </View>
      <Text style={styles.quickChevron}>›</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Bienvenido 👋</Text>
          <Text style={styles.appName}>BMI & Calorías</Text>
        </View>
        <View style={styles.headerIcon}>
          <Text style={styles.headerEmoji}>🏋️</Text>
        </View>
      </View>

      {/* Quick Stats */}
      {(results || latestEntry) && (
        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>Resumen Rápido</Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{results?.bmi || latestEntry?.bmi || '—'}</Text>
              <Text style={styles.statLabel}>Tu IMC</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{latestEntry?.weight || '—'}</Text>
              <Text style={styles.statLabel}>Peso (kg)</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: weightTrend ? (weightTrend.direction === 'down' ? '#27ae60' : '#e74c3c') : '#888' }]}>
                {weightTrend ? `${weightTrend.change > 0 ? '+' : ''}${weightTrend.change}` : '—'}
              </Text>
              <Text style={styles.statLabel}>Tendencia</Text>
            </View>
          </View>
          {results?.bmiCategory && (
            <View style={[styles.categoryBadge, { backgroundColor: results.bmiColor + '22' }]}>
              <Text style={[styles.categoryBadgeText, { color: results.bmiColor }]}>
                {results.bmiCategory}
              </Text>
            </View>
          )}
        </View>
      )}

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Calculadoras</Text>
      <View style={styles.quickActions}>
        <QuickCard
          icon="📐"
          title="Calculadora IMC"
          description="Calcula tu Índice de Masa Corporal"
          onPress={() => onNavigate?.('bmiCalc')}
          color="#4a90d9"
        />
        <QuickCard
          icon="🔥"
          title="Calculadora Calórica"
          description="Calcula tus calorías diarias (BMR/TDEE)"
          onPress={() => onNavigate?.('calorieCalc')}
          color="#e74c3c"
        />
        <QuickCard
          icon="🥗"
          title="Plan Dietético"
          description="Recomendaciones según tu perfil"
          onPress={() => onNavigate?.('dietPlan')}
          color="#27ae60"
        />
        <QuickCard
          icon="📊"
          title="Seguimiento"
          description="Registra y sigue tu peso"
          onPress={() => onNavigate?.('progress')}
          color="#f39c12"
        />
        <QuickCard
          icon="📋"
          title="Historial"
          description="Ve todos tus cálculos anteriores"
          onPress={() => onNavigate?.('history')}
          color="#9b59b6"
        />
      </View>

      {/* Health Tips */}
      <Text style={styles.sectionTitle}>💡 Consejos de Salud</Text>
      <View style={styles.tipsCard}>
        {[
          'Bebe al menos 2 litros de agua al día',
          'Duerme entre 7-9 horas cada noche',
          'Realiza ejercicio 30 min diarios',
          'Consume frutas y verduras variadas',
          'Reduce el consumo de azúcar procesada',
        ].map((tip, i) => (
          <View key={i} style={styles.tipRow}>
            <Text style={styles.tipBullet}>•</Text>
            <Text style={styles.tipText}>{tip}</Text>
          </View>
        ))}
      </View>

      {/* BMI Info */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>📊 Clasificación IMC</Text>
        {[
          { range: '< 18.5', label: 'Bajo Peso', color: '#f39c12' },
          { range: '18.5 - 24.9', label: 'Normal', color: '#27ae60' },
          { range: '25 - 29.9', label: 'Sobrepeso', color: '#f39c12' },
          { range: '30 - 34.9', label: 'Obesidad I', color: '#e67e22' },
          { range: '35 - 39.9', label: 'Obesidad II', color: '#e74c3c' },
          { range: '≥ 40', label: 'Obesidad III', color: '#c0392b' },
        ].map((item, i) => (
          <View key={i} style={styles.bmiRow}>
            <View style={styles.bmiColorDot} />
            <Text style={styles.bmiRange}>{item.range}</Text>
            <Text style={[styles.bmiLabel, { color: item.color }]}>{item.label}</Text>
          </View>
        ))}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 16,
    color: '#888',
  },
  appName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#fff',
    marginTop: 2,
  },
  headerIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2a2a3e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerEmoji: {
    fontSize: 28,
  },
  statsCard: {
    backgroundColor: '#2a2a3e',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
  },
  statsTitle: {
    fontSize: 14,
    color: '#888',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  statLabel: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#3a3a4e',
  },
  categoryBadge: {
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  categoryBadgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 12,
    marginTop: 8,
  },
  quickActions: {
    gap: 8,
    marginBottom: 24,
  },
  quickCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a3e',
    borderRadius: 16,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#4a90d9',
  },
  quickIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  quickInfo: {
    flex: 1,
  },
  quickTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
  },
  quickDesc: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  quickChevron: {
    fontSize: 20,
    color: '#555',
  },
  tipsCard: {
    backgroundColor: '#2a2a3e',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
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
  infoCard: {
    backgroundColor: '#2a2a3e',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 12,
  },
  bmiRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  bmiColorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#f39c12',
    marginRight: 10,
  },
  bmiRange: {
    fontSize: 13,
    color: '#aaa',
    width: 100,
  },
  bmiLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
});
