import React, { useEffect, useRef } from 'react';
import { Dumbbell, Target, Trophy, Users } from 'lucide-react';

const Home = () => {
  const sectionsRef = useRef([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.3,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: Dumbbell,
      title: "Professional Equipment",
      description: "State-of-the-art machines and free weights for every workout need"
    },
    {
      icon: Target,
      title: "Personalized Training",
      description: "Custom workout plans designed to help you reach your specific goals"
    },
    {
      icon: Trophy,
      title: "Proven Results",
      description: "Join hundreds of success stories and transform your body and mind"
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Train alongside motivated individuals in a supportive environment"
    }
  ];

  return (
    <section className="home-section">
      <div className="container">
        {/* First Info Section - Center */}
        <div 
          className="info-section center-info"
          ref={el => sectionsRef.current[0] = el}
        >
          <div className="info-content">
            <h2>Welcome to Iron Forge Gym</h2>
            <p>
              Step into a world where fitness meets excellence. Our gym is designed 
              for those who refuse to settle for average. With cutting-edge equipment, 
              expert trainers, and a community that pushes you to be your best, 
              we're here to help you forge the strongest version of yourself.
            </p>
            <div className="features-grid">
              {features.map((feature, index) => (
                <div key={index} className="feature-card">
                  <feature.icon className="feature-icon" />
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Second Info Section - Center Right */}
        <div 
          className="info-section center-right-info"
          ref={el => sectionsRef.current[1] = el}
        >
          <div className="info-content">
            <div className="content-left">
              <h2>Our Philosophy</h2>
              <p>
                At Iron Forge Gym, we believe that true strength comes from within. 
                Our philosophy is built on the foundation of discipline, dedication, 
                and determination. We don't just build muscles; we build character, 
                confidence, and community.
              </p>
              <ul className="philosophy-list">
                <li>Embrace the challenge, celebrate the progress</li>
                <li>Every rep counts, every day matters</li>
                <li>Strength is not just physical, it's mental</li>
                <li>Community over competition</li>
              </ul>
            </div>
            <div className="content-right">
              <div className="gym-image">
                <img 
                  src="https://images.pexels.com/photos/1229356/pexels-photo-1229356.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Gym Interior" 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Third Info Section - Left Side */}
        <div 
          className="info-section left-info"
          ref={el => sectionsRef.current[2] = el}
        >
          <div className="info-content">
            <div className="content-left">
              <div className="gym-owner-image">
                <img 
                  src="https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Gym Owner" 
                />
              </div>
            </div>
            <div className="content-right">
              <h2>Meet Our Founder</h2>
              <h3>Marcus Steel</h3>
              <p>
                With over 15 years of experience in fitness and bodybuilding, 
                Marcus founded Iron Forge Gym with a vision to create a space 
                where serious athletes and fitness enthusiasts could train 
                without compromise.
              </p>
              <div className="achievements">
                <div className="achievement">
                  <span className="achievement-title">Former Pro Bodybuilder</span>
                  <span className="achievement-detail">3x Regional Champion</span>
                </div>
                <div className="achievement">
                  <span className="achievement-title">Certified Trainer</span>
                  <span className="achievement-detail">NASM, ACSM Certified</span>
                </div>
                <div className="achievement">
                  <span className="achievement-title">Nutrition Expert</span>
                  <span className="achievement-detail">Sports Nutrition Specialist</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Final Section with Gym Tagline */}
        <div 
          className="tagline-section"
          ref={el => sectionsRef.current[3] = el}
        >
          <h2>IRON FORGE GYM</h2>
          <p className="tagline">"Forge Your Strength, Define Your Legacy"</p>
          <div className="cta-buttons">
            <button className="cta-primary">Start Your Journey</button>
            <button className="cta-secondary">Take a Tour</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;