import React, { useState, useMemo } from 'react';
import { useCalorieStore, UnitSystem } from '../stores/calorieStore';

export default function BMIForm() {
  const data = useCalorieStore((s) => s.data);
  const setData = useCalorieStore((s) => s.setData);
  const calculate = useCalorieStore((s) => s.calculate);
  const results = useCalorieStore((s) => s.results);

  const [showResults, setShowResults] = useState(false);

  const handleCalculate = () => {
    calculate();
    setShowResults(true);
  };

  const activityLevels = [
    { value: 1, label: 'Sedentario', desc: 'Poco o nada de ejercicio' },
    { value: 2, label: 'Ligero', desc: '1-3 días/semana' },
    { value: 3, label: 'Moderado', desc: '3-5 días/semana' },
    { value: 4, label: 'Activo', desc: '6-7 días/semana' },
    { value: 5, label: 'Muy Activo', desc: 'Atleta / trabajo físico' },
  ];

  const calorieGoals = useMemo(() => {
    if (!results) return null;
    return {
      lose: results.tdee - 500,
      maintain: results.tdee,
      gain: results.tdee + 500,
    };
  }, [results]);

  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20, color: '#fff' }}>
        📐 Calculadora de IMC y Calorías
      </h2>

      {/* Unit Toggle */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {(['metric', 'imperial'] as UnitSystem[]).map((unit) => (
          <button
            key={unit}
            onClick={() => setData({ unit })}
            style={{
              flex: 1,
              padding: '10px 0',
              borderRadius: 12,
              border: 'none',
              background: data.unit === unit ? '#4a90d9' : '#2a2a3e',
              color: '#fff',
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            {unit === 'metric' ? '🇪🇺 Métrico' : '🇺🇸 Imperial'}
          </button>
        ))}
      </div>

      {/* Gender */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {(['male', 'female'] as const).map((g) => (
          <button
            key={g}
            onClick={() => setData({ gender: g })}
            style={{
              flex: 1,
              padding: '10px 0',
              borderRadius: 12,
              border: 'none',
              background: data.gender === g ? '#4a90d9' : '#2a2a3e',
              color: '#fff',
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            {g === 'male' ? '👨 Hombre' : '👩 Mujer'}
          </button>
        ))}
      </div>

      {/* Age */}
      <label style={{ display: 'block', fontSize: 13, color: '#aaa', marginBottom: 4 }}>Edad</label>
      <input
        type="number"
        value={data.age}
        onChange={(e) => setData({ age: parseInt(e.target.value) || 0 })}
        min={10}
        max={100}
        style={{
          width: '100%',
          padding: 12,
          borderRadius: 12,
          border: '1px solid #3a3a4e',
          background: '#2a2a3e',
          color: '#fff',
          fontSize: 16,
          marginBottom: 12,
          boxSizing: 'border-box',
        }}
      />

      {/* Weight */}
      <label style={{ display: 'block', fontSize: 13, color: '#aaa', marginBottom: 4 }}>
        Peso ({data.unit === 'metric' ? 'kg' : 'lbs'})
      </label>
      <input
        type="number"
        value={data.weight}
        onChange={(e) => setData({ weight: parseFloat(e.target.value) || 0 })}
        style={{
          width: '100%',
          padding: 12,
          borderRadius: 12,
          border: '1px solid #3a3a4e',
          background: '#2a2a3e',
          color: '#fff',
          fontSize: 16,
          marginBottom: 12,
          boxSizing: 'border-box',
        }}
      />

      {/* Height */}
      <label style={{ display: 'block', fontSize: 13, color: '#aaa', marginBottom: 4 }}>
        Altura ({data.unit === 'metric' ? 'cm' : 'in'})
      </label>
      <input
        type="number"
        value={data.height}
        onChange={(e) => setData({ height: parseFloat(e.target.value) || 0 })}
        style={{
          width: '100%',
          padding: 12,
          borderRadius: 12,
          border: '1px solid #3a3a4e',
          background: '#2a2a3e',
          color: '#fff',
          fontSize: 16,
          marginBottom: 16,
          boxSizing: 'border-box',
        }}
      />

      {/* Activity Level */}
      <label style={{ display: 'block', fontSize: 13, color: '#aaa', marginBottom: 8 }}>Nivel de Actividad</label>
      {activityLevels.map((level) => (
        <div
          key={level.value}
          onClick={() => setData({ activityLevel: level.value })}
          style={{
            padding: 12,
            borderRadius: 12,
            border: `2px solid ${data.activityLevel === level.value ? '#4a90d9' : '#3a3a4e'}`,
            marginBottom: 8,
            cursor: 'pointer',
            background: data.activityLevel === level.value ? '#4a90d922' : 'transparent',
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>{level.label}</div>
          <div style={{ fontSize: 12, color: '#888' }}>{level.desc}</div>
        </div>
      ))}

      {/* Calculate Button */}
      <button
        onClick={handleCalculate}
        style={{
          width: '100%',
          padding: 16,
          borderRadius: 16,
          border: 'none',
          background: 'linear-gradient(135deg, #4a90d9, #2980b9)',
          color: '#fff',
          fontSize: 18,
          fontWeight: 700,
          cursor: 'pointer',
          marginTop: 20,
          boxShadow: '0 4px 20px #4a90d944',
        }}
      >
        🧮 Calcular
      </button>

      {/* Results */}
      {showResults && results && (
        <div style={{ marginTop: 24 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 16 }}>📊 Resultados</h3>

          {/* BMI Display */}
          <div style={{
            background: '#2a2a3e',
            borderRadius: 20,
            padding: 24,
            textAlign: 'center',
            marginBottom: 16,
            border: `2px solid ${results.bmiColor}`,
          }}>
            <div style={{ fontSize: 48, fontWeight: 800, color: results.bmiColor }}>
              {results.bmi}
            </div>
            <div style={{ fontSize: 14, color: '#888', marginTop: 4 }}>IMC</div>
            <div style={{
              fontSize: 16,
              fontWeight: 600,
              color: results.bmiColor,
              marginTop: 8,
            }}>
              {results.bmiCategory}
            </div>
          </div>

          {/* BMI Scale */}
          <div style={{
            display: 'flex',
            borderRadius: 8,
            overflow: 'hidden',
            marginBottom: 16,
            height: 8,
          }}>
            <div style={{ flex: 18.5, background: '#f39c12' }} />
            <div style={{ flex: 6.4, background: '#27ae60' }} />
            <div style={{ flex: 5, background: '#f39c12' }} />
            <div style={{ flex: 5, background: '#e67e22' }} />
            <div style={{ flex: 5, background: '#e74c3c' }} />
            <div style={{ flex: 5, background: '#c0392b' }} />
          </div>

          {/* BMR & TDEE */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 12,
            marginBottom: 16,
          }}>
            <div style={{ background: '#2a2a3e', borderRadius: 16, padding: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: '#e74c3c' }}>{results.bmr}</div>
              <div style={{ fontSize: 11, color: '#888' }}>BMR (cal/día)</div>
            </div>
            <div style={{ background: '#2a2a3e', borderRadius: 16, padding: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: '#27ae60' }}>{results.tdee}</div>
              <div style={{ fontSize: 11, color: '#888' }}>TDEE (cal/día)</div>
            </div>
          </div>

          {/* Calorie Goals */}
          {calorieGoals && (
            <div style={{
              background: '#2a2a3e',
              borderRadius: 16,
              padding: 16,
              marginBottom: 16,
            }}>
              <h4 style={{ fontSize: 14, color: '#ccc', marginBottom: 12 }}>🎯 Metas Calóricas</h4>
              {[
                { label: 'Perder peso', cal: calorieGoals.lose, color: '#e74c3c' },
                { label: 'Mantener peso', cal: calorieGoals.maintain, color: '#4a90d9' },
                { label: 'Ganar masa', cal: calorieGoals.gain, color: '#27ae60' },
              ].map((goal) => (
                <div key={goal.label} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '8px 0',
                  borderBottom: '1px solid #3a3a4e',
                }}>
                  <span style={{ fontSize: 13, color: '#aaa' }}>{goal.label}</span>
                  <span style={{ fontSize: 15, fontWeight: 600, color: goal.color }}>
                    {goal.cal} cal
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Healthy Weight */}
          <div style={{
            background: '#2a2a3e',
            borderRadius: 16,
            padding: 16,
            marginBottom: 16,
          }}>
            <h4 style={{ fontSize: 14, color: '#ccc', marginBottom: 8 }}>⚖️ Peso Saludable</h4>
            <div style={{ fontSize: 14, color: '#aaa' }}>
              Rango IMC 18.5-24.9: <strong style={{ color: '#fff' }}>{results.healthyWeightMin} - {results.healthyWeightMax} kg</strong>
            </div>
            {results.weightToLose > 0 && (
              <div style={{ fontSize: 13, color: '#e74c3c', marginTop: 4 }}>
                Para alcanzar peso saludable: -{results.weightToLose} kg
              </div>
            )}
            {results.weightToGain > 0 && (
              <div style={{ fontSize: 13, color: '#27ae60', marginTop: 4 }}>
                Para alcanzar peso saludable: +{results.weightToGain} kg
              </div>
            )}
          </div>

          {/* Save to History */}
          <button
            onClick={() => {
              useCalorieStore.getState().addHistory();
            }}
            style={{
              width: '100%',
              padding: 12,
              borderRadius: 12,
              border: '1px solid #4a90d9',
              background: 'transparent',
              color: '#4a90d9',
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            💾 Guardar en Historial
          </button>
        </div>
      )}
    </div>
  );
}
