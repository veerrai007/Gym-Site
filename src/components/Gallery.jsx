import React, { useState } from 'react';
import { Play, X, Image as ImageIcon, Video } from 'lucide-react';

const Gallery = () => {
  const [activeTab, setActiveTab] = useState('images');
  const [selectedMedia, setSelectedMedia] = useState(null);

  const images = [
    {
      id: 1,
      src: 'https://images.pexels.com/photos/1229356/pexels-photo-1229356.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Gym Equipment',
      category: 'equipment'
    },
    {
      id: 2,
      src: 'https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Training Session',
      category: 'training'
    },
    {
      id: 3,
      src: 'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Female Trainer',
      category: 'trainers'
    },
    {
      id: 4,
      src: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Group Training',
      category: 'training'
    },
    {
      id: 5,
      src: 'https://images.pexels.com/photos/3768114/pexels-photo-3768114.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Yoga Session',
      category: 'classes'
    },
    {
      id: 6,
      src: 'https://images.pexels.com/photos/4162449/pexels-photo-4162449.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Cardio Equipment',
      category: 'equipment'
    },
    {
      id: 7,
      src: 'https://images.pexels.com/photos/3912953/pexels-photo-3912953.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Weight Training',
      category: 'training'
    },
    {
      id: 8,
      src: 'https://images.pexels.com/photos/3757376/pexels-photo-3757376.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Gym Interior',
      category: 'facility'
    }
  ];

  const videos = [
    {
      id: 1,
      thumbnail: 'https://images.pexels.com/photos/1229356/pexels-photo-1229356.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Morning Workout Routine',
      duration: '3:45',
      category: 'workouts'
    },
    {
      id: 2,
      thumbnail: 'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Strength Training Basics',
      duration: '5:20',
      category: 'tutorials'
    },
    {
      id: 3,
      thumbnail: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'HIIT Cardio Session',
      duration: '2:30',
      category: 'workouts'
    },
    {
      id: 4,
      thumbnail: 'https://images.pexels.com/photos/3768114/pexels-photo-3768114.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Yoga Flow for Flexibility',
      duration: '8:15',
      category: 'classes'
    },
    {
      id: 5,
      thumbnail: 'https://images.pexels.com/photos/4162449/pexels-photo-4162449.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Proper Form Demonstration',
      duration: '4:10',
      category: 'tutorials'
    },
    {
      id: 6,
      thumbnail: 'https://images.pexels.com/photos/3912953/pexels-photo-3912953.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Competition Preparation',
      duration: '6:30',
      category: 'advanced'
    }
  ];

  const openModal = (media, type) => {
    setSelectedMedia({ ...media, type });
  };

  const closeModal = () => {
    setSelectedMedia(null);
  };

  const Modal = () => {
    if (!selectedMedia) return null;

    return (
      <div className="gallery-modal" onClick={closeModal}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={closeModal}>
            <X size={24} />
          </button>
          {selectedMedia.type === 'image' ? (
            <img src={selectedMedia.src} alt={selectedMedia.alt} />
          ) : (
            <div className="video-placeholder">
              <Play size={80} />
              <h3>{selectedMedia.title}</h3>
              <p>Duration: {selectedMedia.duration}</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <section className="gallery-section">
      <div className="container">
        <div className="section-header">
          <h2>Gallery</h2>
          <p>See our gym in action</p>
        </div>

        <div className="gallery-tabs">
          <button 
            className={`tab-btn ${activeTab === 'images' ? 'active' : ''}`}
            onClick={() => setActiveTab('images')}
          >
            <ImageIcon size={20} />
            Images
          </button>
          <button 
            className={`tab-btn ${activeTab === 'videos' ? 'active' : ''}`}
            onClick={() => setActiveTab('videos')}
          >
            <Video size={20} />
            Videos
          </button>
        </div>

        {activeTab === 'images' && (
          <div className="gallery-grid">
            {images.map((image) => (
              <div 
                key={image.id} 
                className="gallery-item"
                onClick={() => openModal(image, 'image')}
              >
                <img src={image.src} alt={image.alt} />
                <div className="gallery-overlay">
                  <ImageIcon size={30} />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'videos' && (
          <div className="gallery-grid">
            {videos.map((video) => (
              <div 
                key={video.id} 
                className="gallery-item video-item"
                onClick={() => openModal(video, 'video')}
              >
                <img src={video.thumbnail} alt={video.title} />
                <div className="gallery-overlay">
                  <Play size={30} />
                  <div className="video-info">
                    <h4>{video.title}</h4>
                    <span className="duration">{video.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal />
    </section>
  );
};

export default Gallery;