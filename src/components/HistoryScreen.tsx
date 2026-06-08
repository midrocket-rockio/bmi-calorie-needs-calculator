import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useProgress } from '../../hooks/useProgress';
import { formatDate } from '../../utils/validators';

export default function HistoryScreen({ onNavigate }: { onNavigate?: (screen: string) => void }) {
  const { history, removeHistoryEntry } = useProgress();

  const getBMIColor = (bmi: number): string => {
    if (bmi < 18.5) return '#f39c12';
    if (bmi < 25) return '#27ae60';
    if (bmi < 30) return '#f39c12';
    if (bmi < 35) return '#e67e22';
    return '#e74c3c';
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>📋 Historial</Text>

      {history.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>📭</Text>
          <Text style={styles.emptyText}>Sin registros</Text>
          <Text style={styles.emptySubtext}>
            Calcula tu IMC y guarda en historial
          </Text>
          {onNavigate && (
            <TouchableOpacity
              style={styles.navButton}
              onPress={() => onNavigate('bmiCalc')}
            >
              <Text style={styles.navButtonText}>Ir a Calculadora</Text>
            </TouchableOpacity>
          )}
        </View>
      ) : (
        history.map((entry) => (
          <View key={entry.id} style={styles.entryCard}>
            <View style={styles.entryHeader}>
              <Text style={styles.entryDate}>{formatDate(entry.date)}</Text>
              <TouchableOpacity onPress={() => removeHistoryEntry(entry.id)}>
                <Text style={styles.deleteText}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.entryBody}>
              {/* BMI */}
              <View style={styles.bmiBadge}>
                <Text style={[styles.bmiValue, { color: getBMIColor(entry.bmi) }]}>
                  {entry.bmi}
                </Text>
                <Text style={styles.bmiLabel}>IMC</Text>
              </View>

              <View style={styles.detailsGrid}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Peso</Text>
                  <Text style={styles.detailValue}>{entry.weight} kg</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Altura</Text>
                  <Text style={styles.detailValue}>{entry.height} cm</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>BMR</Text>
                  <Text style={styles.detailValue}>{entry.bmr} cal</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>TDEE</Text>
                  <Text style={styles.detailValue}>{entry.tdee} cal</Text>
                </View>
              </View>

              <View style={styles.categoryBadge}>
                <Text style={[styles.categoryText, { color: entry.bmiColor }]}>
                  {entry.bmiCategory}
                </Text>
              </View>
            </View>
          </View>
        ))
      )}

      {history.length > 0 && (
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Resumen</Text>
          <View style={styles.summaryRow}>
            <View style={styles.summaryStat}>
              <Text style={styles.summaryValue}>{history.length}</Text>
              <Text style={styles.summaryLabel}>Registros</Text>
            </View>
            <View style={styles.summaryStat}>
              <Text style={styles.summaryValue}>
                {Math.round(
                  history.reduce((sum, e) => sum + e.bmi, 0) / history.length * 10
                ) / 10}
              </Text>
              <Text style={styles.summaryLabel}>IMC Promedio</Text>
            </View>
            <View style={styles.summaryStat}>
              <Text style={styles.summaryValue}>
                {Math.round(
                  history.reduce((sum, e) => sum + e.weight, 0) / history.length * 10
                ) / 10}
              </Text>
              <Text style={styles.summaryLabel}>Peso Prom. (kg)</Text>
            </View>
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
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
    marginBottom: 4,
  },
  emptySubtext: {
    fontSize: 13,
    color: '#888',
    textAlign: 'center',
    marginBottom: 16,
  },
  navButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    backgroundColor: '#4a90d9',
  },
  navButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  entryCard: {
    backgroundColor: '#2a2a3e',
    borderRadius: 16,
    marginBottom: 12,
    overflow: 'hidden',
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#1a1a2e',
  },
  entryDate: {
    fontSize: 13,
    color: '#888',
  },
  deleteText: {
    fontSize: 14,
    color: '#e74c3c',
  },
  entryBody: {
    padding: 16,
  },
  bmiBadge: {
    alignItems: 'center',
    marginBottom: 12,
  },
  bmiValue: {
    fontSize: 36,
    fontWeight: '800',
  },
  bmiLabel: {
    fontSize: 12,
    color: '#888',
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  detailItem: {
    flex: '50%',
    backgroundColor: '#1a1a2e',
    borderRadius: 10,
    padding: 10,
  },
  detailLabel: {
    fontSize: 11,
    color: '#888',
  },
  detailValue: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
    marginTop: 2,
  },
  categoryBadge: {
    alignItems: 'center',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
  },
  summaryCard: {
    backgroundColor: '#2a2a3e',
    borderRadius: 16,
    padding: 16,
    marginTop: 8,
  },
  summaryTitle: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryStat: {
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  summaryLabel: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
  },
});
