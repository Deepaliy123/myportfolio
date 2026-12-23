import { portfolioData } from "../data/portfolioData";
import "./About.css";

function About() {
  const { about, location, email, phone, name, role } = portfolioData;

  const stats = [
    { value: "2+", label: "Years Experience" },
    { value: "15+", label: "Projects Built" },
    { value: "10+", label: "Technologies" },
  ];

  return (
    <section id="about">
      <h2>About Me</h2>

      <div className="about-grid">
        {/* Left: Text + Stats */}
        <div className="about-left">
          <div className="about-text glass">
            <div className="about-badge">
              <span className="badge-dot"></span>
              Available for work
            </div>
            <p className="about-para">{about}</p>
            <p className="about-para about-para-secondary">
              I'm {name}, a {role} based in {location}. I focus on writing
              clean, maintainable code and building interfaces that users
              genuinely enjoy using.
            </p>
          </div>

          <div className="about-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-card glass">
                <span className="stat-value gradient-text">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Info cards */}
        <div className="about-cards">
          <div className="info-card glass">
            <div className="info-icon">📍</div>
            <div>
              <span className="info-label">Location</span>
              <p className="info-value">{location}</p>
            </div>
          </div>

          <div className="info-card glass">
            <div className="info-icon">✉️</div>
            <div>
              <span className="info-label">Email</span>
              <p className="info-value">{email}</p>
            </div>
          </div>

          <div className="info-card glass">
            <div className="info-icon">📞</div>
            <div>
              <span className="info-label">Phone</span>
              <p className="info-value">{phone}</p>
            </div>
          </div>

          <div className="info-card glass info-card-highlight">
            <div className="info-icon">💼</div>
            <div>
              <span className="info-label">Open To</span>
              <p className="info-value">Full-time • Freelance • Internships</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;