export default function CurrentWeather({ data, aqi }) {
  const aqiConfig = {
    1: { label: 'Good', class: 'aqi-good' },
    2: { label: 'Fair', class: 'aqi-fair' },
    3: { label: 'Moderate', class: 'aqi-moderate' },
    4: { label: 'Poor', class: 'aqi-poor' },
    5: { label: 'Very Poor', class: 'aqi-very-poor' }
  };

  const currentAqi = aqiConfig[aqi] || { label: 'N/A', class: '' };

  return (
    <div className="glass-card">
      <div className="current-header">
        <div className="city-info">
          <h2>{data.name}, {data.sys.country}</h2>
          <p>{data.weather[0].description}</p>
        </div>
      </div>

      <div className="weather-hero">
        <img
          src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`}
          alt={data.weather[0].description}
        />
        <div className="temp-display">{Math.round(data.main.temp)}°C</div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <span>Humidity</span>
          <strong>{data.main.humidity}%</strong>
        </div>
        <div className="metric-card">
          <span>Wind Speed</span>
          <strong>{data.wind.speed} m/s</strong>
        </div>
        <div className="metric-card">
          <span>Air Quality Index</span>
          <span className={`aqi-badge ${currentAqi.class}`}>
            {currentAqi.label}
          </span>
        </div>
      </div>
    </div>
  );
}