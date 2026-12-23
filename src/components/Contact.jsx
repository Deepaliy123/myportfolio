import { useState } from "react";
import { portfolioData } from "../data/portfolioData";
import "./Contact.css";

function Contact() {
  const { email, phone, location, socials } = portfolioData;
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact">
      <h2>Get In Touch</h2>

      <p className="contact-subtitle">
        Have a project in mind or just want to say hi? My inbox is always open.
      </p>

      <div className="contact-container">
        {/* Left: Form */}
        <form onSubmit={handleSubmit} className="contact-form glass">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@email.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              placeholder="Tell me about your project..."
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary contact-btn">
            {sent ? "Message Sent ✓" : "Send Message"}
            {!sent && <span className="btn-arrow">→</span>}
          </button>
        </form>

        {/* Right: Info */}
        <div className="contact-info">
          <div className="contact-card glass">
            <div className="contact-icon">✉️</div>
            <div>
              <span className="contact-label">Email</span>
              <a href={`mailto:${email}`} className="contact-value">
                {email}
              </a>
            </div>
          </div>

          <div className="contact-card glass">
            <div className="contact-icon">📞</div>
            <div>
              <span className="contact-label">Phone</span>
              <a href={`tel:${phone}`} className="contact-value">
                {phone}
              </a>
            </div>
          </div>

          <div className="contact-card glass">
            <div className="contact-icon">📍</div>
            <div>
              <span className="contact-label">Location</span>
              <p className="contact-value">{location}</p>
            </div>
          </div>

          <div className="contact-socials glass">
            <span className="contact-label">Follow Me</span>
            <div className="social-links">
              <a href={socials.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={socials.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={socials.twitter} target="_blank" rel="noreferrer">
                Twitter
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;