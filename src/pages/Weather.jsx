import React, { useState, useEffect } from 'react';
import OSWindow from '../components/OSWindow';
import { Cloud, Sun, CloudRain, Thermometer, Wind, RefreshCw } from 'lucide-react';

const Weather = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  function fetchWeather() {
    setLoading(true);
    setError(null);
    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

    if (!apiKey) {
      setError('Missing OpenWeather API key. Set VITE_OPENWEATHER_API_KEY in your .env file and restart the dev server.');
      setLoading(false);
      return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=New%20Delhi,in&appid=${apiKey}&units=metric`;

    fetch(url)
      .then(function (response) {
        if (!response.ok) throw new Error('Failed to fetch weather data');
        return response.json();
      })
      .then(function (data) {
        setWeather({
          temperature: Math.round(data.main.temp),
          feelsLike: Math.round(data.main.feels_like),
          windspeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
          weathercode: data.weather[0].id
        });
        setLoading(false);
      })
      .catch(function (err) {
        setError(err.message);
        setLoading(false);
      });
  }

  useEffect(function () {
    console.log('useEffect is running')
    fetchWeather();
  }, []);

  function getWeatherIcon(code) {
    if (code >= 200 && code < 600) return <CloudRain size={64} color="#3b82f6" />;
    if (code === 800) return <Sun size={64} color="#fbbf24" />;
    return <Cloud size={64} color="#94a3b8" />;
  }

  return (
    <OSWindow title="Weather" width="clamp(300px, 90vw, 400px)" height="clamp(400px, 80vh, 450px)">
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
        {loading && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
            <RefreshCw size={32} style={{ animation: 'spin 1s linear infinite' }} />
            <p style={{ opacity: 0.6 }}>Fetching weather...</p>
          </div>
        )}

        {!loading && error && (
          <div style={{ textAlign: 'center', color: '#ef4444' }}>
            <p>{error}</p>
            <button onClick={fetchWeather} className="btn-primary" style={{ marginTop: '10px' }}>Try Again</button>
          </div>
        )}

        {!loading && !error && weather && (
          <>
            <div style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: '24px', marginBottom: '4px' }}>New Delhi, IN</h2>
              <p style={{ opacity: 0.6 }}>Current Conditions</p>
            </div>

            <div>{getWeatherIcon(weather.weathercode)}</div>

            <h1 style={{ fontSize: '48px', fontWeight: 'bold', margin: '0' }}>{weather.temperature}°C</h1>

            <div style={{ display: 'flex', gap: '20px', background: 'rgba(255,255,255,0.05)', padding: '15px 30px', borderRadius: '16px', width: '100%' }}>
              <div style={{ flex: 1, textAlign: 'center' }}>
                <Wind size={18} style={{ marginBottom: '4px', opacity: 0.6 }} />
                <div style={{ fontSize: '14px', fontWeight: '600' }}>{weather.windspeed}</div>
                <div style={{ fontSize: '10px', opacity: 0.5 }}>km/h</div>
              </div>
              <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
              <div style={{ flex: 1, textAlign: 'center' }}>
                <Thermometer size={18} style={{ marginBottom: '4px', opacity: 0.6 }} />
                <div style={{ fontSize: '14px', fontWeight: '600' }}>{weather.feelsLike}°C</div>
                <div style={{ fontSize: '10px', opacity: 0.5 }}>RealFeel</div>
              </div>
            </div>

            <button onClick={fetchWeather} style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}>
              <RefreshCw size={12} /> Refresh
            </button>
          </>
        )}
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </OSWindow>
  );
};

export default Weather;
