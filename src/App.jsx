import { useState, useEffect } from 'react';
import { fetchWeatherData } from './api/weather';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import ForecastGrid from './components/ForecastGrid';
import './App.css';

export default function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('app-theme') || 'light';
  });

  // Apply theme to document element whenever theme state changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('app-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleSearch = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeatherData(city);
      setWeather(data);
    } catch (err) {
      setError(err.response?.status === 404 ? 'City not found' : 'Failed to fetch weather data');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header>
        <button className="theme-toggle-btn" onClick={toggleTheme}>
          {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </button>
        <h1>Weather Dashboard</h1>
        <SearchBar onSearch={handleSearch} />
      </header>

      {loading && <div className="state-box">Fetching weather data...</div>}
      {error && <div className="state-box error">{error}</div>}

      {weather && !loading && (
        <main style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <CurrentWeather data={weather.current} aqi={weather.aqi} />
          <ForecastGrid forecast={weather.forecast} />
        </main>
      )}
    </div>
  );
}