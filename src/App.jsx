import { useState } from "react";
import axios from "axios";
import "./App.css";

const API_KEY = "5daee078985c4de2a7d185254261409";

function App() {
  const [cityInput, setCityInput] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const chkWeather = async (event) => {
    event.preventDefault();

    const city = cityInput.trim();

    if (city === "") {
      setWeather(null);
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const API_URL = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=yes`;
      const response = await axios.get(API_URL);
      const data = response.data;

      setWeather({
        cityName: data.location.name,
        country: data.location.country,
        temperature: data.current.temp_c,
        feelsLike: data.current.feelslike_c,
        condition: data.current.condition.text,
        weatherIcon: data.current.condition.icon,
        humidity: data.current.humidity,
        windSpeed: data.current.wind_kph,
        windDirection: data.current.wind_dir,
        pressure: data.current.pressure_mb,
        visibility: data.current.vis_km,
        uv: data.current.uv,
      });
    } catch (err) {
      const message =
        err.response?.data?.error?.message ||
        err.message ||
        "Unable to find weather.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="weather-card">
      <h1>Weather App</h1>

      <form onSubmit={chkWeather}>
        <input
          type="text"
          placeholder="Enter city name!"
          value={cityInput}
          onChange={(e) => setCityInput(e.target.value)}
        />
        <button type="submit">Check Weather</button>
      </form>

      <ul>
        {loading && <li className="loading">Checking weather...</li>}

        {!loading && error && <li className="error">{error}</li>}

        {!loading && !error && weather && (
          <>
            <li>
              <img
                className="weather-icon"
                src={`https:${weather.weatherIcon}`}
                alt={weather.condition}
              />
              <div className="temperature">{weather.temperature}°C</div>
              <div className="condition">{weather.condition}</div>
            </li>

            <li>
              📍 <strong>Location:</strong> {weather.cityName},{" "}
              {weather.country}
            </li>

            <li>
              🌡️ <strong>Feels Like:</strong> {weather.feelsLike}°C
            </li>

            <li>
              💧 <strong>Humidity:</strong> {weather.humidity}%
            </li>

            <li>
              💨 <strong>Wind:</strong> {weather.windSpeed} km/h (
              {weather.windDirection})
            </li>

            <li>
              🌪️ <strong>Pressure:</strong> {weather.pressure} mb
            </li>

            <li>
              👁️ <strong>Visibility:</strong> {weather.visibility} km
            </li>

            <li>
              ☀️ <strong>UV Index:</strong> {weather.uv}
            </li>
          </>
        )}
      </ul>
    </div>
  );
}

export default App;
