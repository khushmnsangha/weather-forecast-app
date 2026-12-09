
import { useState } from "react";
import "./App.css";

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const weatherDescriptions = {
    0: "Clear Sky ☀️",
    1: "Mainly Clear 🌤️",
    2: "Partly Cloudy ⛅",
    3: "Overcast ☁️",
    45: "Foggy 🌫️",
    48: "Depositing Rime Fog 🌫️",
    51: "Light Drizzle 🌦️",
    53: "Moderate Drizzle 🌦️",
    55: "Dense Drizzle 🌧️",
    61: "Slight Rain 🌧️",
    63: "Moderate Rain 🌧️",
    65: "Heavy Rain ⛈️",
    71: "Slight Snow ❄️",
    73: "Moderate Snow ❄️",
    75: "Heavy Snow ❄️",
    80: "Rain Showers 🌦️",
    81: "Moderate Showers 🌧️",
    82: "Heavy Showers ⛈️",
    95: "Thunderstorm ⛈️",
    96: "Thunderstorm with Hail ⛈️",
    99: "Heavy Thunderstorm ⛈️"
  };

  const searchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setWeather(null);

      const response = await fetch(
        `${API_BASE_URL}/weather?city=${encodeURIComponent(city)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch weather");
      }

      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addToFavourites = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/favorites`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          city: weather.city,
          country: weather.country
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not save favourite");
      }

      alert("City added to favourites!");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="app">
      <h1>Weather Forecast</h1>
      <p className="subtitle">
        Check the weather anywhere in the world
      </p>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchWeather()}
        />

        <button onClick={searchWeather}>Search</button>
      </div>

      {loading && <p>Loading weather...</p>}
      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>
            {weather.city}, {weather.country}
          </h2>

          <div className="temperature">
            {weather.current.temperature_2m}°C
          </div>

          <p>
            {weatherDescriptions[weather.current.weather_code] ||
              "Weather information unavailable"}
          </p>

          <p>
            Feels like: {weather.current.apparent_temperature}°C
          </p>

          <p>
            Humidity: {weather.current.relative_humidity_2m}%
          </p>

          <p>
            Wind speed: {weather.current.wind_speed_10m} km/h
          </p>

          <button onClick={addToFavourites}>
            ❤️ Add to Favourites
          </button>

          <h3>7-Day Forecast</h3>

          <div className="forecast">
            {weather.daily.time.map((date, index) => (
              <div className="forecast-day" key={date}>
                <strong>{date}</strong>
                <p>
                  Max: {weather.daily.temperature_2m_max[index]}°C
                </p>
                <p>
                  Min: {weather.daily.temperature_2m_min[index]}°C
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
