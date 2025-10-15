import React, { useState } from "react";

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "4a474e9d2b36a94a70b369527323471e"; // OpenWeatherMap API key

  const fetchWeather = async (e) => {
    e.preventDefault();
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "City not found");
      }

      const data = await response.json();
      setWeather({
        temperature: data.main.temp,
        humidity: data.main.humidity,
        condition: data.weather[0].main,
        city: data.name,
        country: data.sys.country,
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ fontFamily: "Arial", textAlign: "center", marginTop: "50px" }}>
      <h2>🌤️ React Weather App</h2>
      <form onSubmit={fetchWeather}>
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{
            padding: "10px",
            fontSize: "16px",
            marginRight: "10px",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 15px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Get Weather
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            borderRadius: "10px",
            backgroundColor: "#f0f0f0",
            display: "inline-block",
          }}
        >
          <h3>
            {weather.city}, {weather.country}
          </h3>
          <p>🌡️ Temperature: {weather.temperature}°C</p>
          <p>💧 Humidity: {weather.humidity}%</p>
          <p>☁️ Condition: {weather.condition}</p>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;
