'use client';

import { useState } from 'react';

export default function DeviceInputForm({ onSubmit, isLoading }) {
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState(null);
  const [locationError, setLocationError] = useState('');

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser');
      return;
    }

    setLocationError('');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setLocationError('');
      },
      (error) => {
        setLocationError(`Location error: ${error.message}`);
      }
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!description.trim()) {
      alert('Please describe your device');
      return;
    }

    if (!location) {
      alert('Please enable location services');
      return;
    }

    onSubmit({
      deviceDescription: description,
      latitude: location.latitude,
      longitude: location.longitude,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: 'rgba(30, 41, 59, 0.7)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(16, 185, 129, 0.3)',
        borderRadius: '1.5rem',
        padding: '2rem',
        marginTop: '2rem'
      }}
    >
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#34d399', marginBottom: '0.5rem' }}>
          🔍 Analyze Your Device
        </h2>
        <p style={{ color: '#cbd5e1', fontSize: '0.875rem' }}>Get AI-powered disposal guidance</p>
      </div>

      {locationError && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          borderRadius: '0.5rem',
          padding: '0.75rem',
          color: '#fca5a5',
          marginBottom: '1.5rem',
          fontSize: '0.875rem'
        }}>
          ⚠️ {locationError}
        </div>
      )}

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', color: '#34d399', fontWeight: '600', marginBottom: '0.75rem' }}>
          📱 Device Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your device (e.g., 'Old laptop with lithium battery', 'Mobile phone with cracked screen')"
          disabled={isLoading}
          style={{
            width: '100%',
            padding: '0.75rem',
            background: 'rgba(51, 65, 85, 0.5)',
            border: '2px solid rgba(16, 185, 129, 0.3)',
            color: 'white',
            borderRadius: '0.5rem',
            fontSize: '0.95rem',
            minHeight: '100px',
            fontFamily: 'inherit',
            resize: 'vertical',
            opacity: isLoading ? 0.6 : 1,
            cursor: isLoading ? 'not-allowed' : 'text'
          }}
        />
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', color: '#34d399', fontWeight: '600', marginBottom: '0.75rem' }}>
          📍 Your Location
        </label>
        <button
          type="button"
          onClick={handleGetLocation}
          disabled={isLoading}
          style={{
            width: '100%',
            padding: '0.75rem',
            background: 'rgba(51, 65, 85, 0.5)',
            border: '2px solid rgba(16, 185, 129, 0.3)',
            color: '#34d399',
            borderRadius: '0.5rem',
            fontWeight: '600',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            opacity: isLoading ? 0.6 : 1,
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => !isLoading && (e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.6)')}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.3)')}
        >
          {location
            ? `✓ Location Found (${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)})`
            : '📌 Allow Location Access'}
        </button>
        {location && (
          <p style={{ color: '#34d399', fontSize: '0.875rem', marginTop: '0.5rem' }}>
            ✓ Location enabled for recycling center search
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading || !location}
        style={{
          width: '100%',
          padding: '0.875rem',
          background: location && !isLoading 
            ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
            : 'rgba(16, 185, 129, 0.3)',
          color: 'white',
          border: 'none',
          borderRadius: '0.75rem',
          fontWeight: '600',
          cursor: location && !isLoading ? 'pointer' : 'not-allowed',
          transition: 'all 0.3s',
          opacity: isLoading ? 0.7 : 1,
          boxShadow: location && !isLoading ? '0 4px 15px rgba(16, 185, 129, 0.3)' : 'none'
        }}
        onMouseEnter={(e) => {
          if (location && !isLoading) {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 8px 25px rgba(16, 185, 129, 0.4)';
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          if (location && !isLoading) {
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.3)';
          }
        }}
      >
        {isLoading ? '⏳ Analyzing...' : '🚀 Analyze Device'}
      </button>

      <p style={{ color: '#64748b', fontSize: '0.75rem', textAlign: 'center', marginTop: '1rem' }}>
        Your location is only used to find nearby recycling centers and is not stored.
      </p>
    </form>
  );
}
