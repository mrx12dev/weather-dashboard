export default function ForecastGrid({ forecast }) {
  return (
    <div className="forecast-section">
      <h3>5-Day Forecast (Midday)</h3>
      <div className="forecast-grid">
        {forecast.map((item) => {
          const date = new Date(item.dt * 1000).toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
          });

          return (
            <div key={item.dt} className="forecast-card">
              <div className="forecast-date">{date}</div>
              <img
                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                alt={item.weather[0].description}
              />
              <div className="forecast-temp">{Math.round(item.main.temp_max)}°C</div>
              <div className="forecast-desc">{item.weather[0].description}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}