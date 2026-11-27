import { useState, useEffect } from "react";
import "./App.css";

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

function App() {
  const [query, setQuery] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const fetchWeather = async (cityName) => {
    if (!cityName?.trim()) return;

    if (!API_KEY) {
      setError("API key not configured");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          cityName.trim()
        )}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "City not found");
      }

      setWeather(data);
    } catch (err) {
      setError(err.message === "city not found" ? "City not found" : "Failed to load weather");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather("Karkala");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      fetchWeather(query);
      setQuery("");
    }
  };

  return (
    <div className="container">
      <main className="weather-wrapper">
        <header className="header">
          <span className="brand">Weather</span>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </header>

        <form className="search-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="search-input"
            placeholder="Search city..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
            spellCheck="false"
          />
          <button type="submit" className="search-btn" disabled={loading || !query.trim()}>
            Search
          </button>
        </form>

        {loading && (
          <div className="status-box">
            <span className="spinner" />
            <span>Updating weather...</span>
          </div>
        )}

        {error && !loading && (
          <div className="status-box error-box">
            <span>{error}</span>
          </div>
        )}

        {weather && !loading && (
          <section className="card">
            <div className="card-top">
              <div>
                <h1 className="city-name">
                  {weather.name}
                  <span className="country-code">{weather.sys?.country}</span>
                </h1>
                <p className="condition">
                  {weather.weather?.[0]?.description}
                </p>
              </div>
              {weather.weather?.[0]?.icon && (
                <img
                  className="weather-icon"
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  alt={weather.weather[0].description}
                />
              )}
            </div>

            <div className="temp-display">
              <span className="temp-value">{Math.round(weather.main?.temp)}</span>
              <span className="temp-unit">°C</span>
            </div>

            <div className="metrics-grid">
              <div className="metric-item">
                <span className="metric-label">Feels Like</span>
                <span className="metric-value">{Math.round(weather.main?.feels_like)}°C</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Humidity</span>
                <span className="metric-value">{weather.main?.humidity}%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Wind</span>
                <span className="metric-value">{Math.round(weather.wind?.speed * 3.6)} km/h</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Pressure</span>
                <span className="metric-value">{weather.main?.pressure} hPa</span>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
