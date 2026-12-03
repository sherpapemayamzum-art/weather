import "./App.css";
export default function About() {
  const theme = localStorage.getItem("theme") || "light";
  return (
    <div className={`app-shell ${theme}`}>
      <main className="weather-dashboard about-page">
        <section className="about-hero">
          <p className="eyebrow">About this project</p>
          <h1>Weather, at a glance.</h1>
<p> Weather makes it easy to check current conditions for selected places in Nepal, all in one clear, simple dashboard.</p>
        </section>
        <section className="about-grid" aria-label="About Weather">
          <article className="about-card">
            <span className="about-number" aria-hidden="true">01</span>
            <h2>See the essentials</h2>
<p>Check the temperature, humidity, wind, pressure, visibility, and local sunrise and sunset times.</p>
          </article>
          <article className="about-card">
            <span className="about-number" aria-hidden="true">02</span>
            <h2>Make it yours</h2>
<p> Choose a location, switch between Celsius and Fahrenheit, and pick a light or dark theme.</p>
          </article>
          <article className="about-card">
            <span className="about-number" aria-hidden="true">03</span>
            <h2>Weather data</h2>
<p>Current conditions are provided by OpenWeather. Local conditions can vary, especially in mountainous areas.</p>
          </article>
        </section>
        <p className="about-note">
          Weather is for general information. Check local guidance for
          time-sensitive travel or safety decisions.
        </p>
      </main>
    </div>
  );
}
