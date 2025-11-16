// components/Skills/Skills.js
import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Languages",
      skills: [
        { name: "HTML5", level: 90 },
        { name: "CSS3", level: 85 },
        { name: "JavaScript (ES6+)", level: 88 }
      ]
    },
    {
      title: "Frameworks & Libraries",
      skills: [
        { name: "React.js", level: 87 },
        { name: "Bootstrap", level: 83 }
      ]
    },
    {
      title: "State Management",
      skills: [
        { name: "Context API", level: 82 }
      ]
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 83 },
        { name: "RESTful API", level: 86 }
      ]
    },
    {
      title: "Databases",
      skills: [
        { name: "MySQL", level: 80 },
        { name: "PostgreSQL", level: 78 }
      ]
    },
    {
      title: "Tools & Methodologies",
      skills: [
        { name: "Git & GitHub", level: 88 },
        { name: "Agile/Scrum", level: 84 },
        { name: "UI/UX", level: 82 },
        { name: "Communication & Collaboration", level: 90 }
      ]
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>
        <div className="section-divider"></div>
        <p className="section-description">
          Here are the technologies and methodologies I work with to create amazing digital experiences.
        </p>

        <div className="skills-container">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-progress">
                      <div 
                        className="skill-progress-bar" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-legend">
          <div className="legend-item">
            <div className="legend-color beginner"></div>
            <span>Beginner (0-60%)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color intermediate"></div>
            <span>Intermediate (61-80%)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color advanced"></div>
            <span>Advanced (81-100%)</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;