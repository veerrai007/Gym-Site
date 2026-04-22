import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [showWelcome, setShowWelcome] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const welcomeTimer = setTimeout(() => {
      setShowWelcome(true);
    }, 1500);

    const detailsTimer = setTimeout(() => {
      setShowDetails(true);
    }, 2500);

    return () => {
      clearTimeout(welcomeTimer);
      clearTimeout(detailsTimer);
    };
  }, []);

  return (
    <section className="hero">
      <div className="gym-name">
        <h1>IRON FORGE GYM</h1>
      </div>
      
      <div className="hero-content">
        <div className={`welcome-text ${showWelcome ? 'animate-up' : ''}`}>
          <h2>Transform Your Body</h2>
          <h3>Forge Your Future</h3>
        </div>
        
        <div className={`hero-details ${showDetails ? 'animate-up' : ''}`}>
          <p>Where champions are made and limits are broken</p>
          <p>Professional training • State-of-the-art equipment • Expert guidance</p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">500+</span>
              <span className="stat-label">Members</span>
            </div>
            <div className="stat">
              <span className="stat-number">10+</span>
              <span className="stat-label">Trainers</span>
            </div>
            <div className="stat">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Access</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="hero-background">
        <div className="gradient-overlay"></div>
      </div>
    </section>
  );
};

export default Hero;