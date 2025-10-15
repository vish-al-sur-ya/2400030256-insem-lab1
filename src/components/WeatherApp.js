import React, { useState } from "react";

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "7fdcd7d43d36d1d85e6e8a1aa5fd0d11"; // Replace with your key

  const fetchWeather = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();

      if (data.cod !== 200) {
        setError("City not found!");
        setWeather(null);
        return;
      }

      setWeather({
        temperature: data.main.temp,
        humidity: data.main.humidity,
        condition: data.weather[0].main,
        city: data.name,
        country: data.sys.country,
      });
      setError("");
    } catch (err) {
      setError("Failed to fetch data.");
      setWeather(null);
    }
  };

  return (
    <div className="weather-container">
      <form onSubmit={fetchWeather}>
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Get Weather</button>
      </form>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-info">
          <h2>
            {weather.city}, {weather.country}
          </h2>
          <p>🌡 Temperature: {weather.temperature} °C</p>
          <p>💧 Humidity: {weather.humidity}%</p>
          <p>🌈 Condition: {weather.condition}</p>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;
