import React, { useState } from 'react';
import { Mail, Phone, Linkedin, MapPin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send an email or form submission
    alert(`Thanks for reaching out, ${formData.name}! Your message has been sent.`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Have a project in mind or want to discuss opportunities?</p>
        
        <div className="contact-wrapper">
          <div className="contact-info">
            <h3 className="contact-title">Contact Information</h3>
            <p className="contact-desc">
              Whether you have a question about my experience, want to discuss a project, or just want to say hi, 
              feel free to reach out. I'm always open to discussing new opportunities, especially in backend and full-stack development.
            </p>
            
            <div className="info-items">
              <div className="info-item">
                <div className="info-icon"><Mail size={20} /></div>
                <div className="info-content">
                  <h4>Email (Primary)</h4>
                  <a href="mailto:mengeste@example.com">techrnt15@gmail.com</a>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon"><Phone size={20} /></div>
                <div className="info-content">
                  <h4>Phone (Urgent)</h4>
                  <a href="tel:+251960266702">+251 960266702</a>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon"><Linkedin size={20} /></div>
                <div className="info-content">
                  <h4>LinkedIn</h4>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer">linkedin.com/in/mengeste</a>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon"><MapPin size={20} /></div>
                <div className="info-content">
                  <h4>Location</h4>
                  <p>Addis Ababa, Ethiopia</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3 className="form-title">Send Me a Message</h3>
              
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe" 
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com" 
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="5" 
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hello, I'd like to discuss a project..." 
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary submit-btn">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
