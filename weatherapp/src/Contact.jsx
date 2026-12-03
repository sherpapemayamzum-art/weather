import { useState } from "react";
import "./App.css";
export default function Contact() {
  const [status, setStatus] = useState("");
  const theme = localStorage.getItem("theme") || "light";
  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus("Message delivery isn't configured, so your message was not sent.");
  };
  return (
    <div className={`app-shell ${theme}`}>
      <main className="weather-dashboard contact-page">
        <section className="contact-intro">
          <p className="eyebrow">Get in touch</p>
          <h1>Contact</h1>
          <p>Have a question or feedback about Weather? Leave a message below.</p>
        </section>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-field">
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required/></div>
            <div className="contact-field">
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required/></div>
           <div className="contact-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={7}
              required
            />
          </div>

          <button className="contact-submit" type="submit">
            Send message
          </button>
          <p className="contact-delivery-note">
            Message delivery is not connected yet.
          </p>
          {status && <p className="contact-status" role="status">{status}</p>}
        </form>
      </main>
    </div>
  );
}
