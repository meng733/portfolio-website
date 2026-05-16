import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>
        
        <div className="experience-timeline">
          
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <div className="exp-header">
                <div>
                  <h3 className="role">Web Developer <span className="highlight">(Backend-Focused)</span></h3>
                  <h4 className="company"><Briefcase size={16} /> Bala Media</h4>
                </div>
                <div className="duration">
                  <Calendar size={16} /> 2+ Years Experience
                </div>
              </div>
              
              <div className="exp-body">
                <p className="exp-desc">
                  Focused on developing robust backend foundations for scalable web applications, 
                  ensuring optimal performance and secure data handling.
                </p>
                
                <div className="responsibilities">
                  <h5>Key Responsibilities:</h5>
                  <ul>
                    <li>Building and maintaining scalable web applications using modern architectures.</li>
                    <li>Designing, developing, and optimizing highly-available RESTful APIs.</li>
                    <li>Database management, schema design, and query optimization for improved performance.</li>
                    <li>Working on complete performance optimization to reduce latency and handle larger loads.</li>
                  </ul>
                </div>
                
                <div className="tech-stack">
                  <span className="tech-badge">Node.js</span>
                  <span className="tech-badge">Express</span>
                  <span className="tech-badge">JavaScript</span>
                  <span className="tech-badge">React</span>
                   <span className="tech-badge">PostgreSQL</span>
                   <span className="tech-badge">MongoDB</span>
                  <span className="tech-badge">REST APIs</span>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Experience;
