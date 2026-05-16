import React from 'react';
import { Database, Server, Smartphone, KeyRound, Bug, Zap, Laptop, Layout } from 'lucide-react';
import './Skills.css';

const Skills = () => {
  const primarySkills = [
    { name: 'Backend & frontend Development', icon: <Server size={24} />, progress: 95 },
    { name: 'RESTful API Design', icon: <KeyRound size={24} />, progress: 90 },
    { name: 'Database Management', icon: <Database size={24} />, progress: 85 },
    { name: 'Authentication Systems', icon: <KeyRound size={24} />, progress: 85 },
    { name: 'Error Handling & Debugging', icon: <Bug size={24} />, progress: 90 },
    { name: 'Performance Optimization', icon: <Zap size={24} />, progress: 80 },
  ];

  const secondarySkills = [
    { name: 'Full-Stack Development', description: 'React + Node.js Backend', icon: <Layout size={24} /> },
    { name: 'System Design', description: 'Scalable Architectures', icon: <Laptop size={24} /> },
    { name: 'Responsive UI/UX', description: 'Currently improving design skills', icon: <Smartphone size={24} /> },
  ];

  return (
    <section id="skills" className="section bg-alt">
      <div className="container">
        <h2 className="section-title">Core Skills</h2>
        
        <div className="skills-grid">
          <div className="skills-column">
            <h3 className="column-title">Primary Expertise (Backend)</h3>
            <div className="progress-list">
              {primarySkills.map((skill, index) => (
                <div className="progress-item" key={index}>
                  <div className="progress-info">
                    <span className="skill-name">
                      <span className="skill-icon">{skill.icon}</span>
                      {skill.name}
                    </span>
                    <span className="skill-percentage">{skill.progress}%</span>
                  </div>
                  <div className="progress-bg">
                    <div 
                      className="progress-bar" 
                      style={{ width: `${skill.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="skills-column">
            <h3 className="column-title">Complementary Skills</h3>
            <div className="icon-cards">
              {secondarySkills.map((skill, index) => (
                <div className="icon-card" key={index}>
                  <div className="card-icon">{skill.icon}</div>
                  <div className="card-content">
                    <h4>{skill.name}</h4>
                    <p>{skill.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
