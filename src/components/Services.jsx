import React from 'react';
import { MonitorPlay, Settings, Database, ServerCrash, Smartphone, Layers } from 'lucide-react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <Settings />,
      title: 'Backend Development',
      description: 'Specialized backend engineering using Node.js, Express, and Python. Building secure, robust, and reliable server-side architecture.',
    },
    {
      icon: <Layers />,
      title: 'RESTful API Design',
      description: 'Designing and implementing clean, intuitive, and documentable RESTful APIs that connect applications seamlessly.',
    },
    {
      icon: <Database />,
      title: 'Database Management',
      description: 'Creating scalable database schemas and managing SQL/NoSQL databases with optimization for quick data retrieval.',
    },
    {
      icon: <MonitorPlay />,
      title: 'Full-Stack Development',
      description: 'Developing complete web solutions combining powerful backend systems with interactive React frontend interfaces.',
    },
    {
      icon: <ServerCrash />,
      title: 'Performance Tuning',
      description: 'Identifying bottlenecks and optimizing server performance, caching strategies, and database queries for maximum speed.',
    },
    {
      icon: <Smartphone />,
      title: 'UI/UX Improvement',
      description: 'Continuously improving user interface and web design skills to deliver polished, complete, and responsive client-side solutions.',
    },
  ];

  return (
    <section id="services" className="section">
      <div className="container">
        <h2 className="section-title">My Services</h2>
        <p className="section-subtitle">Delivering high-quality technical solutions</p>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
