import React from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail, Code2, Sparkles } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-background-gradients">
        <div className="gradient-sphere sphere-1"></div>
        <div className="gradient-sphere sphere-2"></div>
      </div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={16} className="badge-icon" />
            <span>Available for Hire</span>
          </div>
          
          <h1 className="name">
            Hi, I'm <br />
            <span className="gradient-text">Mengeste</span>
          </h1>
          
          <h2 className="title">
            Full-Stack Developer <br />
            <span className="subtitle-glow">Specializing in Backend</span>
          </h2>
          
          <p className="summary">
            I craft scalable web applications, robust APIs, and seamless user experiences using Node.js, React, and Python. Turning complex problems into elegant, real-world solutions.
          </p>
          
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary btn-glow">
              View Projects <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-glass">
              Contact Me
            </a>
          </div>
          
          <div className="social-links modern-socials">
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
            <a href="mailto:contact@example.com" aria-label="Email"><Mail size={20} /></a>
          </div>
        </div>
        
        <div className="hero-image-wrapper">
          <div className="image-card">
            <div className="image-hologram"></div>
            <img 
              src="https://i.postimg.cc/wvpHbfd8/IMG-1.jpg" 
              alt="Mengeste" 
              className="profile-pic"
            />
            
            {/* Floating Glass Badges */}
            <div className="glass-badge badge-left">
              <div className="badge-icon-wrapper"><Code2 size={20} /></div>
              <div className="badge-text">
                <span className="badge-value">2+</span>
                <span className="badge-label">Years Exp.</span>
              </div>
            </div>
            
            <div className="glass-badge badge-right">
              <div className="badge-status-dot"></div>
              <span className="badge-label">Backend Expert</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
