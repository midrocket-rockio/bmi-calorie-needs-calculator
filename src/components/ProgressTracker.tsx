import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useProgress } from '../../hooks/useProgress';
import { useBmiCalc } from '../../hooks/useBmiCalc';

export default function ProgressTracker() {
  const { progress, latestEntry, weightTrend, addProgressEntry, removeProgressEntry } = useProgress();
  const { data } = useBmiCalc();
  const [weightInput, setWeightInput] = useState('');

  const handleAddWeight = () => {
    const weight = parseFloat(weightInput);
    if (isNaN(weight) || weight <= 0) return;

    const heightM = data.height / 100;
    const bmi = data.unit === 'imperial'
      ? (weight * 0.453592) / (heightM * heightM)
      : weight / (heightM * heightM);

    addProgressEntry(weight, Math.round(bmi * 10) / 10);
    setWeightInput('');
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('es-ES', {
      month: 'short',
      day: 'numeric',
    });
  };

  const getTrendIcon = () => {
    if (!weightTrend) return '';
    if (weightTrend.direction === 'down') return '📉';
    if (weightTrend.direction === 'up') return '📈';
    return '➡️';
  };

  const getTrendColor = () => {
    if (!weightTrend) return '#888';
    if (weightTrend.direction === 'down') return '#27ae60';
    if (weightTrend.direction === 'up') return '#e74c3c';
    return '#888';
  };

  // Simple mini chart of last 7 entries
  const renderMiniChart = () => {
    const recent = progress.slice(0, 7).reverse();
    if (recent.length < 2) return null;

    const maxWeight = Math.max(...recent.map((e) => e.weight));
    const minWeight = Math.min(...recent.map((e) => e.weight));
    const range = maxWeight - minWeight || 1;

    return (
      <View style={styles.chartContainer}>
        <View style={styles.chartBars}>
          {recent.map((entry, i) => {
            const heightPercent = ((entry.weight - minWeight) / range) * 100;
            return (
              <View key={entry.id} style={styles.chartItem}>
                <View
                  style={[
                    styles.chartBar,
                    {
                      height: Math.max(heightPercent, 5),
                      backgroundColor: i === 0 ? '#4a90d9' : '#4a90d988',
                    },
                  ]}
                />
                <Text style={styles.chartLabel}>{formatDate(entry.date)}</Text>
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>📊 Seguimiento de Peso</Text>

      {/* Latest Entry */}
      {latestEntry && (
        <View style={styles.latestCard}>
          <Text style={styles.latestLabel}>Última Medición</Text>
          <View style={styles.latestRow}>
            <View style={styles.latestStat}>
              <Text style={styles.latestValue}>{latestEntry.weight}</Text>
              <Text style={styles.latestUnit}>kg</Text>
            </View>
            {latestEntry.bmi !== undefined && (
              <View style={styles.latestStat}>
                <Text style={styles.latestValue}>{latestEntry.bmi}</Text>
                <Text style={styles.latestUnit}>IMC</Text>
              </View>
            )}
            <View style={styles.latestStat}>
              <Text style={[styles.latestValue, { color: getTrendColor() }]}>
                {getTrendIcon()}
              </Text>
              <Text style={styles.latestUnit}>Tendencia</Text>
            </View>
          </View>
          <Text style={styles.latestDate}>{formatDate(latestEntry.date)}</Text>
        </View>
      )}

      {/* Weight Trend */}
      {weightTrend && (
        <View style={styles.trendCard}>
          <Text style={styles.trendLabel}>Tendencia</Text>
          <Text style={[styles.trendValue, { color: getTrendColor() }]}>
            {weightTrend.change > 0 ? '+' : ''}{weightTrend.change} kg
          </Text>
          <Text style={styles.trendPeriod}>{weightTrend.period}</Text>
        </View>
      )}

      {/* Mini Chart */}
      {renderMiniChart()}

      {/* Add Weight */}
      <View style={styles.addCard}>
        <Text style={styles.addLabel}>Registrar Peso</Text>
        <View style={styles.addRow}>
          <TextInput
            style={styles.weightInput}
            value={weightInput}
            onChangeText={setWeightInput}
            keyboardType="decimal-pad"
            placeholder="Peso en kg"
          />
          <TouchableOpacity style={styles.addButton} onPress={handleAddWeight}>
            <Text style={styles.addButtonText}>+ Agregar</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* History */}
      <Text style={styles.historyTitle}>Historial de Pesos</Text>
      {progress.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>📭</Text>
          <Text style={styles.emptyText}>No hay registros aún</Text>
          <Text style={styles.emptySubtext}>Registra tu peso para comenzar a seguir tu progreso</Text>
        </View>
      ) : (
        progress.map((entry) => (
          <View key={entry.id} style={styles.entryCard}>
            <View style={styles.entryLeft}>
              <Text style={styles.entryWeight}>{entry.weight} kg</Text>
              {entry.bmi !== undefined && (
                <Text style={styles.entryBmi}>IMC: {entry.bmi}</Text>
              )}
            </View>
            <View style={styles.entryRight}>
              <Text style={styles.entryDate}>{formatDate(entry.date)}</Text>
              <TouchableOpacity onPress={() => removeProgressEntry(entry.id)}>
                <Text style={styles.deleteText}>✕</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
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
  latestCard: {
    backgroundColor: '#2a2a3e',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  latestLabel: {
    fontSize: 13,
    color: '#888',
    marginBottom: 12,
  },
  latestRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  latestStat: {
    alignItems: 'center',
  },
  latestValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
  },
  latestUnit: {
    fontSize: 12,
    color: '#888',
  },
  latestDate: {
    fontSize: 13,
    color: '#888',
    textAlign: 'center',
  },
  trendCard: {
    backgroundColor: '#2a2a3e',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
  },
  trendLabel: {
    fontSize: 13,
    color: '#888',
    marginBottom: 4,
  },
  trendValue: {
    fontSize: 24,
    fontWeight: '700',
  },
  trendPeriod: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  chartContainer: {
    backgroundColor: '#2a2a3e',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  chartBars: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 100,
  },
  chartItem: {
    alignItems: 'center',
    flex: 1,
  },
  chartBar: {
    width: 20,
    borderRadius: 4,
    marginBottom: 4,
  },
  chartLabel: {
    fontSize: 9,
    color: '#888',
  },
  addCard: {
    backgroundColor: '#2a2a3e',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  addLabel: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 8,
  },
  addRow: {
    flexDirection: 'row',
    gap: 8,
  },
  weightInput: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#3a3a4e',
    backgroundColor: '#1a1a2e',
    color: '#fff',
    fontSize: 16,
  },
  addButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#4a90d9',
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 12,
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
  },
  entryCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#2a2a3e',
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
  },
  entryLeft: {
    flex: 1,
  },
  entryWeight: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  entryBmi: {
    fontSize: 12,
    color: '#888',
  },
  entryRight: {
    alignItems: 'flex-end',
  },
  entryDate: {
    fontSize: 12,
    color: '#888',
  },
  deleteText: {
    fontSize: 14,
    color: '#e74c3c',
    marginTop: 4,
  },
});
