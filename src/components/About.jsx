import React from 'react';
import { BookOpen, Code, Terminal, Trophy } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section bg-alt">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text">
            <p className="about-description">
              Hello! I'm Mengeste, a passionate and dedicated <strong>Full-Stack Developer</strong> with a 
              strong focus on backend engineering. My journey in tech started with a deep curiosity about 
              how things work behind the scenes, leading me to specialize in building robust and scalable systems.
            </p>
            <p className="about-description">
              Currently, I am not  working toward becoming a job-ready developer and continuously contributing 
              to impactful projects that solve real-world problems. I thrive in environments where I can learn, 
              grow, and write clean, efficient code.
            </p>
            
            <div className="about-stats">
              <div className="stat-card">
                <div className="stat-icon"><Terminal size={24} /></div>
                <h4> 2+ Years</h4>
                <p>Coding Experience</p>
              </div>
              <div className="stat-card">
                <div className="stat-icon"><Trophy size={24} /></div>
                <h4>10+ Projects</h4>
                <p>Completed Successfully</p>
              </div>
            </div>
          </div>
          
          <div className="about-cards">
            <div className="info-card education">
              <div className="card-header">
                <BookOpen size={24} className="icon" />
                <h3>Education</h3>
              </div>
              <div className="card-body">
                <h4 className="degree">Software Engineering</h4>
                <p className="institution">Addis Ababa Institute of Technology</p>
                <p className="desc">
                  Building a strong foundation in programming, system design, and software architecture. 
                  Focused on algorithms, data structures, and the complete software development lifecycle.
                </p>
              </div>
            </div>
            
            <div className="info-card learning">
              <div className="card-header">
                <Code size={24} className="icon" />
                <h3>Tech Stack & Focus</h3>
              </div>
              <div className="card-body">
                <ul className="tech-list">
                  <li><strong>Backend:</strong> Node.js, Express, Python, Java, Go ,Rust</li>
                  <li><strong>Frontend:</strong> React, JavaScript, HTML, CSS, TailwindCSS</li>
                  <li><strong>Databases:</strong> SQL, NoSQL, MangoDB</li>
                </ul>
                <p className="desc mt-3">
                  Emphasizing continuous learning and hands-on projects to bridge theoretical knowledge with practical execution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
