import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Full-Stack Image Hosting & Link Generation Platform',
      description: 'A fully scalable e-commerce backend with secure authentication, cart management, and payment processing.',
      tech: ['Node.js', 'Express', 'MongoDB', 'React', 'Tailwind CSS'],
      features: ['Authentication S', 'Database Integration', 'Payment Gateway'],
      github: 'https://github.com/meng733/Hosting-image-link-generation',
      demo: '#',
      color: 'blue'
    },
    {
      title: 'Real-time Chat Application',
      description: 'A responsive full-stack chat application enabling real-time messaging between users in different chat rooms.',
      tech: ['React', 'Node.js', 'Socket.io', 'Express'],
      features: ['WebSockets', 'Responsive UI', 'Real-time Events'],
      github: '#',
      demo: '#',
      color: 'purple'
    },
    {
      title: 'Task Management System',
      description: 'An organizational tool for teams to manage tasks, assign roles, and track project progress efficiently.',
      tech: ['React', 'Python', 'Django', 'PostgreSQL'],
      features: ['Role-based Auth', 'Responsive UI', 'Relational DB'],
      github: '#',
      demo: '#',
      color: 'green'
    }
  ];

  return (
    <section id="projects" className="section bg-alt">
      <div className="container">
        <h2 className="section-title">Selected Projects</h2>
        <p className="section-subtitle">A showcase of my recent work</p>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-header">
                <div className={`project-folder color-${project.color}`}></div>
                <div className="project-links">
                  <a href={project.github} aria-label="GitHub Repository" className="icon-link">
                    <Github size={20} />
                  </a>
                  <a href={project.demo} aria-label="Live Demo" className="icon-link">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
              
              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                
                <div className="project-features">
                  {project.features.map((feature, idx) => (
                    <span className="feature-item" key={idx}>✓ {feature}</span>
                  ))}
                </div>
              </div>
              
              <div className="project-footer">
                <div className="project-tech">
                  {project.tech.map((tech, idx) => (
                    <span key={idx}>{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
