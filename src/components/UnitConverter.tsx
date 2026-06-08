import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { convertWeight, convertHeight } from '../../services/calculatorService';

export default function UnitConverter() {
  const [weightInput, setWeightInput] = useState('70');
  const [heightInput, setHeightInput] = useState('170');

  const weightNum = parseFloat(weightInput) || 0;
  const heightNum = parseFloat(heightInput) || 0;

  const weightKg = Math.round(weightNum * 0.453592 * 10) / 10;
  const weightLbs = Math.round(weightNum * 2.20462 * 10) / 10;
  const heightCm = Math.round(heightNum * 2.54 * 10) / 10;
  const heightIn = Math.round(heightNum * 0.393701 * 10) / 10;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>🔄 Conversor de Unidades</Text>

      {/* Weight Converter */}
      <View style={styles.converterCard}>
        <Text style={styles.converterTitle}>⚖️ Peso</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Kilogramos (kg)</Text>
          <TextInput
            style={styles.converterInput}
            value={weightInput}
            onChangeText={setWeightInput}
            keyboardType="decimal-pad"
            placeholder="70"
          />
        </View>

        <View style={styles.converterRow}>
          <View style={styles.converterResult}>
            <Text style={styles.converterValue}>{weightNum}</Text>
            <Text style={styles.converterUnit}>kg</Text>
          </View>
          <Text style={styles.converterArrow}>⇄</Text>
          <View style={styles.converterResult}>
            <Text style={styles.converterValue}>{weightKg}</Text>
            <Text style={styles.converterUnit}>kg → lbs</Text>
          </View>
        </View>

        <View style={styles.converterRow}>
          <View style={styles.converterResult}>
            <Text style={styles.converterValue}>{weightLbs}</Text>
            <Text style={styles.converterUnit}>lbs</Text>
          </View>
          <Text style={styles.converterArrow}>⇄</Text>
          <View style={styles.converterResult}>
            <Text style={styles.converterValue}>{weightNum}</Text>
            <Text style={styles.converterUnit}>lbs → kg</Text>
          </View>
        </View>
      </View>

      {/* Height Converter */}
      <View style={styles.converterCard}>
        <Text style={styles.converterTitle}>📏 Altura</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Centímetros (cm)</Text>
          <TextInput
            style={styles.converterInput}
            value={heightInput}
            onChangeText={setHeightInput}
            keyboardType="decimal-pad"
            placeholder="170"
          />
        </View>

        <View style={styles.converterRow}>
          <View style={styles.converterResult}>
            <Text style={styles.converterValue}>{heightNum}</Text>
            <Text style={styles.converterUnit}>cm</Text>
          </View>
          <Text style={styles.converterArrow}>⇄</Text>
          <View style={styles.converterResult}>
            <Text style={styles.converterValue}>{heightIn}</Text>
            <Text style={styles.converterUnit}>cm → in</Text>
          </View>
        </View>

        <View style={styles.converterRow}>
          <View style={styles.converterResult}>
            <Text style={styles.converterValue}>{heightIn}</Text>
            <Text style={styles.converterUnit}>in</Text>
          </View>
          <Text style={styles.converterArrow}>⇄</Text>
          <View style={styles.converterResult}>
            <Text style={styles.converterValue}>{heightCm}</Text>
            <Text style={styles.converterUnit}>in → cm</Text>
          </View>
        </View>
      </View>

      {/* Common Conversions */}
      <View style={styles.converterCard}>
        <Text style={styles.converterTitle}>📌 Conversiones Comunes</Text>
        {[
          { from: '1 kg', to: '2.205 lbs' },
          { from: '1 lb', to: '0.454 kg' },
          { from: '1 cm', to: '0.394 in' },
          { from: '1 in', to: '2.54 cm' },
          { from: '100 kg', to: '220.46 lbs' },
          { from: '170 cm', to: '66.93 in' },
          { from: '5 ft', to: '152.4 cm' },
          { from: '6 ft', to: '182.88 cm' },
        ].map((conv, i) => (
          <View key={i} style={styles.commonRow}>
            <Text style={styles.commonText}>{conv.from}</Text>
            <Text style={styles.commonArrow}>=</Text>
            <Text style={styles.commonResult}>{conv.to}</Text>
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
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  converterCard: {
    backgroundColor: '#2a2a3e',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  converterTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 12,
  },
  inputGroup: {
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 13,
    color: '#aaa',
    marginBottom: 4,
  },
  converterInput: {
    width: '100%',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#3a3a4e',
    backgroundColor: '#1a1a2e',
    color: '#fff',
    fontSize: 16,
  },
  converterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  converterResult: {
    alignItems: 'center',
  },
  converterValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4a90d9',
  },
  converterUnit: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
  },
  converterArrow: {
    fontSize: 20,
    color: '#888',
    marginHorizontal: 8,
  },
  commonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a4e',
  },
  commonText: {
    fontSize: 14,
    color: '#aaa',
  },
  commonArrow: {
    fontSize: 14,
    color: '#888',
  },
  commonResult: {
    fontSize: 14,
    color: '#4a90d9',
    fontWeight: '600',
  },
});
