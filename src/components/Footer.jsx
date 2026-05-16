import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer bg-alt">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>Men<span>geste.</span></h2>
            <p>Full-Stack Developer (Backend Specialist)</p>
          </div>
          
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Mengeste. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
