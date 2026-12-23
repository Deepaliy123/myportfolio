import { portfolioData } from "../data/portfolioData";
import profileImg from "../assets/profile.jpg";
import "./Hero.css";

function Hero() {
  const { name, role, tagline, socials } = portfolioData;

  return (
    <section id="home" className="hero">
      <div className="hero-left">
        <p className="hero-greeting">
          <span className="wave">👋</span> Hello, I'm
        </p>

        <h1 className="hero-name">{name}</h1>

        <h2 className="hero-role">
          <span className="gradient-text">{role}</span>
        </h2>

        <p className="hero-tagline">{tagline}</p>

        <div className="hero-buttons">
          <a href="#contact" className="btn btn-primary">
            Hire Me
            <span className="btn-arrow">→</span>
          </a>
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            View GitHub
          </a>
        </div>

        <div className="hero-socials">
          <a href={socials.github} target="_blank" rel="noreferrer">GitHub</a>
          <span className="dot">•</span>
          <a href={socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <span className="dot">•</span>
          <a href={socials.twitter} target="_blank" rel="noreferrer">Twitter</a>
        </div>
      </div>

      <div className="hero-right">
        <div className="avatar-wrapper">
          <div className="avatar-glow"></div>
          <div className="avatar">
            <img src={profileImg} alt={name} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;