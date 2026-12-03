
import axios from "axios";
import { useEffect, useState } from "react";
import "./App.css";

function Home() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("Kathmandu");
  const [unit, setUnit] = useState(() => localStorage.getItem("unit") || "metric");
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchWeather = async () => {
      setLoading(true);
      setError("");

      const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
      if (!apiKey) {
        if (active) {
          setError("Add VITE_OPENWEATHER_API_KEY to .env.local to load weather.");
          setLoading(false);
        }
        return;
      }

      try {
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${encodeURIComponent(apiKey)}&units=${unit}`,
        );
        if (active) setWeather(response.data);
      } catch {
        if (active) setError("We couldn't load the weather right now.");
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchWeather();
    return () => {
      active = false;
    };
  }, [city, unit]);

  const handleUnitChange = (newUnit) => {
    setUnit(newUnit);
    localStorage.setItem("unit", newUnit);
  };

  const handleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const temperatureUnit = unit === "metric" ? "C" : "F";
  const speedUnit = unit === "metric" ? "m/s" : "mph";
  const now = new Date();
  const dateLabel = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  const timeLabel = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  const toTime = (timestamp) =>
    timestamp
      ? new Date(timestamp * 1000).toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        })
      : "--";

  const weatherIcon = weather?.weather?.[0]?.icon;
  const condition = weather?.weather?.[0]?.main || "Clear";
  const description = weather?.weather?.[0]?.description || "Clear sky";

  return (
    <div className={`app-shell ${theme}`}>
      <main className="weather-dashboard">
        <header className="topbar">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7.5 18.5h9a5 5 0 0 0 .7-9.94A6 6 0 0 0 5.7 10.3 4.2 4.2 0 0 0 7.5 18.5Z" />
                <path d="M12 2.5v2M4.5 5l1.4 1.4M19.5 5l-1.4 1.4" />
              </svg>
            </div>
            <span>Weather</span>
          </div>

          <div className="controls">
            <label className="city-select" htmlFor="city">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21s6-5.2 6-11a6 6 0 1 0-12 0c0 5.8 6 11 6 11Z" />
                <circle cx="12" cy="10" r="2" />
              </svg>
              <select id="city" value={city} onChange={(event) => setCity(event.target.value)}>
                <option value="Kathmandu">Kathmandu</option>
                <option value="Mustang">Mustang</option>
                <option value="Solukhumbu">Solukhumbu</option>
                <option value="Manang">Manang</option>
                <option value="Lumbini">Lumbini</option>
              </select>
            </label>

            <div className="unit-toggle" role="group" aria-label="Temperature units">
              <button
                className={`unit-button ${unit === "metric" ? "active" : ""}`}
                type="button"
                onClick={() => handleUnitChange("metric")}
                aria-label="Show temperature in Celsius"
                aria-pressed={unit === "metric"}
              >
                °C
              </button>
              <button
                className={`unit-button ${unit === "imperial" ? "active" : ""}`}
                type="button"
                onClick={() => handleUnitChange("imperial")}
                aria-label="Show temperature in Fahrenheit"
                aria-pressed={unit === "imperial"}
              >
                °F
              </button>
            </div>

            <button
              className="theme-button"
              type="button"
              onClick={handleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            >
              {theme === "light" ? (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
                </svg>
              )}
            </button>
          </div>
        </header>

        {loading ? (
          <div className="loading-state" aria-live="polite">
            <div className="loading-orbit" />
            <p>Loading weather...</p>
          </div>
        ) : error ? (
          <div className="error-state" role="alert">
            <strong>Something went wrong</strong>
            <p>{error}</p>
          </div>
        ) : (
          <div className="dashboard-content">
            <section className="hero-card">
              <div className="hero-glow" />
              <div className="location-block">
                <p className="eyebrow">Current location</p>
                <h1>{weather?.name || city}</h1>
                <p className="date-line">{dateLabel} · {timeLabel}</p>
              </div>

              <div className="condition-block">
                <div className="weather-icon-large">
                  {weatherIcon ? (
                    <img
                      src={`https://openweathermap.org/img/wn/${weatherIcon}@4x.png`}
                      alt={description}
                    />
                  ) : (
                    <div className="sun-icon" />
                  )}
                </div>
                <div>
                  <div className="temperature">
                    {Math.round(weather?.main?.temp ?? 0)}
                    <span>°{temperatureUnit}</span>
                  </div>
                  <p className="condition">{condition}</p>
                  <p className="feels-like">
                    Feels like {Math.round(weather?.main?.feels_like ?? 0)}°
                  </p>
                </div>
              </div>
            </section>

            <section className="details-grid" aria-label="Weather details">
              <article className="detail-card">
                <div className="detail-icon humidity-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 2.8S6.5 9.2 6.5 14a5.5 5.5 0 0 0 11 0C17.5 9.2 12 2.8 12 2.8Z" />
                    <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
                  </svg>
                </div>
                <div>
                  <p>Humidity</p>
                  <strong>{weather?.main?.humidity ?? "--"}%</strong>
                </div>
              </article>

              <article className="detail-card">
                <div className="detail-icon wind-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M3 8h11.5a2.5 2.5 0 1 0-2.2-3.7M3 12h16a2.5 2.5 0 1 1-2.2 3.7M3 16h8" />
                  </svg>
                </div>
                <div>
                  <p>Wind</p>
                  <strong>{weather?.wind?.speed ?? "--"} <small>{speedUnit}</small></strong>
                </div>
              </article>

              <article className="detail-card">
                <div className="detail-icon pressure-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="13" r="7" />
                    <path d="M12 13l3-3M9 3h6M12 3v3" />
                  </svg>
                </div>
                <div>
                  <p>Pressure</p>
                  <strong>{weather?.main?.pressure ?? "--"} <small>hPa</small></strong>
                </div>
              </article>

              <article className="detail-card">
                <div className="detail-icon visibility-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z" />
                    <circle cx="12" cy="12" r="2.5" />
                  </svg>
                </div>
                <div>
                  <p>Visibility</p>
                  <strong>
                    {weather?.visibility != null ? (weather.visibility / 1000).toFixed(1) : "--"}
                    <small> km</small>
                  </strong>
                </div>
              </article>
            </section>

            <section className="sun-card">
              <div className="sun-heading">
                <div>
                  <p className="eyebrow">Sunlight</p>
                  <h2>Sunrise &amp; Sunset</h2>
                </div>
                <span className="daylight-status">Daytime</span>
              </div>

              <div className="sun-times">
                <div className="sun-time">
                  <div className="sun-mini sunrise" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 17h16M12 3v8M8 7l4 4 4-4M7 13a5 5 0 0 1 10 0" />
                    </svg>
                  </div>
                  <div>
                    <p>Sunrise</p>
                    <strong>{toTime(weather?.sys?.sunrise)}</strong>
                  </div>
                </div>

                <div className="sun-progress" aria-hidden="true">
                  <div className="progress-line">
                    <span className="progress-dot" />
                  </div>
                </div>

                <div className="sun-time sunset-time">
                  <div className="sun-mini sunset" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 17h16M12 11V3M8 7l4-4 4 4M7 13a5 5 0 0 1 10 0" />
                    </svg>
                  </div>
                  <div>
                    <p>Sunset</p>
                    <strong>{toTime(weather?.sys?.sunset)}</strong>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default Home;
