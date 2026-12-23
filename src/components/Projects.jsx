import { portfolioData } from "../data/portfolioData";
import "./Projects.css";

function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={project.title} className="project-card glass">
            <div className="project-top">
              <span className="project-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  title="View Code"
                >
                  ⌘
                </a>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  title="Live Demo"
                >
                  ↗
                </a>
              </div>
            </div>

            <h3 className="project-title">{project.title}</h3>
            <p className="project-desc">{project.description}</p>

            <div className="tech-tags">
              {project.tech.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>

            <div className="project-footer">
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-cta"
              >
                View Project <span>→</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;