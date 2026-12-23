import { useEffect, useRef, useState } from "react";
import { portfolioData } from "../data/portfolioData";
import "./Skills.css";

function Skills() {
  const { skills } = portfolioData;
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef}>
      <h2>Skills</h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={skill.name} className="skill-card glass">
            <div className="skill-header">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-level">{skill.level}%</span>
            </div>

            <div className="skill-bar">
              <div
                className="skill-fill"
                style={{
                  width: visible ? `${skill.level}%` : "0%",
                  transitionDelay: `${index * 0.1}s`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;