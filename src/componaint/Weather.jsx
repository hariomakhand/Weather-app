import React, { useState } from 'react'
import './weather.css'

const Weather = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  const Api_key = "641cd4dacebb03ea7800c888eae0a36f";

  const weatherFatch = async () => {
    try {
      if (!city) {
        setError("⚠️ Please enter a city name");
        setWeather(null);
        return;
      }

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${Api_key}&units=metric`
      );

      const data = await res.json();

      if (data.cod === "404") {
        setError("❌ City not found");
        setWeather(null);
      } else {
        setWeather(data);
        setError('');
      }
    } catch (err) {
      setError("⚠️ Something went wrong");
    }
  };

  return (
    <div className="container">
      <div className="weather-box">
        <h1 className="title">🌤 Weather App</h1>

        <div className="input-group">
          <input
            className="input"
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button className="button" onClick={weatherFatch}>
            Search
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather-card">
            <h2>
              {weather.name}, {weather.sys.country}
            </h2>
            <p>🌡 Temp: {weather.main.temp} °C</p>
            <p>☁ Weather: {weather.weather[0].description}</p>
            <p>💨 Wind: {weather.wind.speed} m/s</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;
