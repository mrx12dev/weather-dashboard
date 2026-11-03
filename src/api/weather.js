import axios from 'axios';

// Access environment variable in Vite
const API_KEY = import.meta.env.VITE_OPENWEATHERMAP_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const fetchWeatherData = async (city) => {
  if (!API_KEY) {
    throw new Error('API key missing! Check your .env.local file.');
  }

  // 1. Fetch current weather for basic stats & lat/lon coordinates
  const currentRes = await axios.get(`${BASE_URL}/weather`, {
    params: { q: city, appid: API_KEY, units: 'metric' }
  });

  const { lat, lon } = currentRes.data.coord;

  // 2. Fetch forecast & air pollution endpoints concurrently
  const [forecastRes, aqiRes] = await Promise.all([
    axios.get(`${BASE_URL}/forecast`, {
      params: { q: city, appid: API_KEY, units: 'metric' }
    }),
    axios.get(`${BASE_URL}/air_pollution`, {
      params: { lat, lon, appid: API_KEY }
    })
  ]);

  return {
    current: currentRes.data,
    forecast: forecastRes.data.list.filter((item) => item.dt_txt.includes('12:00:00')),
    aqi: aqiRes.data.list[0].main.aqi
  };
};