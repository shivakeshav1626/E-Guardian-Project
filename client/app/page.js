'use client';

import { useState } from 'react';
import DeviceInputForm from '../components/DeviceInputForm';
import ResultCard from '../components/ResultCard';
import LoaderSpinner from '../components/LoaderSpinner';
import { analyzeDevice } from '../lib/api';

export default function Home() {
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(true);

  const handleAnalysis = async (data) => {
    setIsLoading(true);
    setError('');
    try {
      const result = await analyzeDevice(data.deviceDescription, data.latitude, data.longitude);
      setAnalysisResult(result);
      setShowForm(false);
    } catch (err) {
      setError('Failed to analyze device. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewAnalysis = () => {
    setShowForm(true);
    setAnalysisResult(null);
    setError('');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0d374e 100%)',
      color: '#f8fafc',
      padding: '2rem',
      fontFamily: 'Sora, sans-serif'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <h1 style={{
          fontSize: '3rem',
          marginBottom: '1rem',
          background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          ♻️ E-Waste Disposal Guide
        </h1>
        
        <p style={{
          fontSize: '1.25rem',
          color: '#cbd5e1',
          marginBottom: '2rem',
          lineHeight: '1.8'
        }}>
          Smart e-waste disposal with AI analysis
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          marginTop: '3rem'
        }}>
          {[
            { icon: '🤖', title: 'AI Analysis', desc: 'Device identification powered by AI' },
            { icon: '⚠️', title: 'Hazard Detection', desc: 'Identify dangerous components' },
            { icon: '📋', title: 'Safe Instructions', desc: 'Step-by-step disposal guide' },
            { icon: '🌍', title: 'Environmental Impact', desc: 'CO₂ savings & metrics' }
          ].map((feature, idx) => (
            <div key={idx} style={{
              background: 'rgba(30, 41, 59, 0.5)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              borderRadius: '1.5rem',
              padding: '2rem',
              transition: 'all 0.3s',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.5)';
              e.currentTarget.style.transform = 'translateY(-6px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.2)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{feature.icon}</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.5rem', color: '#f8fafc' }}>
                {feature.title}
              </h3>
              <p style={{ color: '#cbd5e1', fontSize: '0.95rem' }}>{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Main Content - Form or Results */}
        <div style={{ marginTop: '3rem' }}>
          {isLoading && <LoaderSpinner />}
          
          {error && (
            <div style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '0.75rem',
              padding: '1rem',
              color: '#fca5a5',
              marginBottom: '2rem'
            }}>
              {error}
            </div>
          )}
          
          {showForm ? (
            <DeviceInputForm onSubmit={handleAnalysis} isLoading={isLoading} />
          ) : analysisResult ? (
            <div>
              <ResultCard result={analysisResult.data} />
              <button
                onClick={handleNewAnalysis}
                style={{
                  marginTop: '2rem',
                  width: '100%',
                  padding: '0.875rem 2rem',
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.75rem',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(16, 185, 129, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.3)';
                }}
              >
                ← Analyze Another Device
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
