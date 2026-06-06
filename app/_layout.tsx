import React from 'react';
import BMIForm from '../components/BMIForm';

export default function App() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)',
      color: '#ffffff',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    }}>
      {/* Header */}
      <div style={{
        padding: '20px',
        borderBottom: '1px solid #2a2a3e',
        textAlign: 'center',
      }}>
        <h1 style={{
          fontSize: 22,
          fontWeight: 700,
          margin: 0,
          background: 'linear-gradient(135deg, #e74c3c, #f39c12)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          🏋️ BMI & Calorías
        </h1>
        <p style={{ fontSize: 12, color: '#666', margin: '4px 0 0' }}>
          Calcula tu IMC, TDEE y metas calóricas
        </p>
      </div>

      <BMIForm />
    </div>
  );
}
