import React from 'react';
import { Award, Clock, Target, Star } from 'lucide-react';

const Trainers = () => {
  const trainers = [
    {
      id: 1,
      name: 'Sarah Mitchell',
      specialty: 'Strength & Conditioning',
      experience: '8 years',
      image: 'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=800',
      achievements: [
        'NASM Certified Personal Trainer',
        'Former Olympic Weightlifting Coach',
        'Powerlifting State Champion'
      ],
      sessions: ['Strength Training', 'Olympic Lifting', 'Powerlifting'],
      schedule: {
        'Monday': '6:00 AM - 2:00 PM',
        'Tuesday': '6:00 AM - 2:00 PM',
        'Wednesday': '6:00 AM - 2:00 PM',
        'Thursday': '6:00 AM - 2:00 PM',
        'Friday': '6:00 AM - 12:00 PM',
        'Saturday': '8:00 AM - 12:00 PM'
      },
      rating: 4.9,
      bio: 'Sarah specializes in building raw strength and power. Her systematic approach to training has helped over 200 clients achieve their strength goals.'
    },
    {
      id: 2,
      name: 'Marcus Rodriguez',
      specialty: 'CrossFit & HIIT',
      experience: '6 years',
      image: 'https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=800',
      achievements: [
        'CrossFit Level 3 Trainer',
        'Regional CrossFit Games Competitor',
        'Military Fitness Specialist'
      ],
      sessions: ['CrossFit', 'HIIT', 'Military Training', 'Competition Prep'],
      schedule: {
        'Monday': '5:00 AM - 1:00 PM',
        'Tuesday': '5:00 AM - 1:00 PM',
        'Wednesday': '5:00 AM - 1:00 PM',
        'Thursday': '5:00 AM - 1:00 PM',
        'Friday': '5:00 AM - 1:00 PM',
        'Sunday': '9:00 AM - 1:00 PM'
      },
      rating: 4.8,
      bio: 'Marcus brings military precision to every workout. His high-intensity training methods push athletes to break through their limits.'
    },
    {
      id: 3,
      name: 'Emma Thompson',
      specialty: 'Yoga & Flexibility',
      experience: '10 years',
      image: 'https://images.pexels.com/photos/3768114/pexels-photo-3768114.jpeg?auto=compress&cs=tinysrgb&w=800',
      achievements: [
        'RYT-500 Yoga Instructor',
        'Rehabilitation Specialist',
        'Mindfulness Coach Certification'
      ],
      sessions: ['Yoga', 'Pilates', 'Flexibility Training', 'Meditation'],
      schedule: {
        'Monday': '8:00 AM - 4:00 PM',
        'Tuesday': '8:00 AM - 4:00 PM',
        'Wednesday': '8:00 AM - 4:00 PM',
        'Thursday': '8:00 AM - 4:00 PM',
        'Friday': '8:00 AM - 2:00 PM',
        'Saturday': '9:00 AM - 1:00 PM',
        'Sunday': '9:00 AM - 1:00 PM'
      },
      rating: 5.0,
      bio: 'Emma focuses on the mind-body connection, helping clients find balance, flexibility, and inner peace through movement.'
    },
    {
      id: 4,
      name: 'Jake Anderson',
      specialty: 'Bodybuilding & Physique',
      experience: '7 years',
      image: 'https://images.pexels.com/photos/1229356/pexels-photo-1229356.jpeg?auto=compress&cs=tinysrgb&w=800',
      achievements: [
        'IFBB Pro Bodybuilder',
        'Mr. Olympia Regional Winner',
        'Sports Nutrition Specialist'
      ],
      sessions: ['Bodybuilding', 'Physique Training', 'Contest Prep', 'Nutrition'],
      schedule: {
        'Monday': '10:00 AM - 6:00 PM',
        'Tuesday': '10:00 AM - 6:00 PM',
        'Wednesday': '10:00 AM - 6:00 PM',
        'Thursday': '10:00 AM - 6:00 PM',
        'Friday': '10:00 AM - 4:00 PM',
        'Saturday': '10:00 AM - 2:00 PM'
      },
      rating: 4.9,
      bio: 'Jake transforms physiques with precision and artistry. His expertise in muscle development and contest preparation is unmatched.'
    },
    {
      id: 5,
      name: 'Olivia Chen',
      specialty: 'Functional Movement',
      experience: '5 years',
      image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800',
      achievements: [
        'FMS Certified Specialist',
        'Corrective Exercise Specialist',
        'Athletic Performance Coach'
      ],
      sessions: ['Functional Training', 'Corrective Exercise', 'Athletic Performance', 'Injury Prevention'],
      schedule: {
        'Monday': '7:00 AM - 3:00 PM',
        'Tuesday': '7:00 AM - 3:00 PM',
        'Wednesday': '7:00 AM - 3:00 PM',
        'Thursday': '7:00 AM - 3:00 PM',
        'Friday': '7:00 AM - 1:00 PM',
        'Saturday': '8:00 AM - 12:00 PM'
      },
      rating: 4.8,
      bio: 'Olivia specializes in movement quality and injury prevention, ensuring every client moves efficiently and safely.'
    },
    {
      id: 6,
      name: 'David Kim',
      specialty: 'Sports Performance',
      experience: '9 years',
      image: 'https://images.pexels.com/photos/1229356/pexels-photo-1229356.jpeg?auto=compress&cs=tinysrgb&w=800',
      achievements: [
        'CSCS Certified Strength Coach',
        'Former Division I Athlete',
        'Speed & Agility Specialist'
      ],
      sessions: ['Sports Performance', 'Speed Training', 'Agility Training', 'Plyometrics'],
      schedule: {
        'Monday': '6:00 AM - 2:00 PM',
        'Tuesday': '6:00 AM - 2:00 PM',
        'Wednesday': '6:00 AM - 2:00 PM',
        'Thursday': '6:00 AM - 2:00 PM',
        'Friday': '6:00 AM - 12:00 PM',
        'Sunday': '10:00 AM - 2:00 PM'
      },
      rating: 4.9,
      bio: 'David trains elite athletes and weekend warriors alike, focusing on explosive power and sport-specific performance.'
    }
  ];

  return (
    <section className="trainers-section">
      <div className="container">
        <div className="section-header">
          <h2>Meet Our Expert Trainers</h2>
          <p>World-class trainers dedicated to your success</p>
        </div>

        <div className="trainers-grid">
          {trainers.map((trainer) => (
            <div key={trainer.id} className="trainer-card">
              <div className="trainer-image">
                <img src={trainer.image} alt={trainer.name} />
                <div className="trainer-rating">
                  <Star size={16} fill="currentColor" />
                  <span>{trainer.rating}</span>
                </div>
              </div>
              
              <div className="trainer-info">
                <h3>{trainer.name}</h3>
                <p className="trainer-specialty">{trainer.specialty}</p>
                <p className="trainer-experience">{trainer.experience} experience</p>
                
                <div className="trainer-bio">
                  <p>{trainer.bio}</p>
                </div>

                <div className="trainer-achievements">
                  <h4>
                    <Award size={16} />
                    Achievements
                  </h4>
                  <ul>
                    {trainer.achievements.map((achievement, index) => (
                      <li key={index}>{achievement}</li>
                    ))}
                  </ul>
                </div>

                <div className="trainer-sessions">
                  <h4>
                    <Target size={16} />
                    Specialties
                  </h4>
                  <div className="session-tags">
                    {trainer.sessions.map((session, index) => (
                      <span key={index} className="session-tag">{session}</span>
                    ))}
                  </div>
                </div>

                <div className="trainer-schedule">
                  <h4>
                    <Clock size={16} />
                    Schedule
                  </h4>
                  <div className="schedule-list">
                    {Object.entries(trainer.schedule).map(([day, time]) => (
                      <div key={day} className="schedule-item">
                        <span className="day">{day}</span>
                        <span className="time">{time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button className="book-trainer-btn">Book Session</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;