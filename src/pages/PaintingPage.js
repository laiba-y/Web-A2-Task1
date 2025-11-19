import { useState } from 'react';
import { Link } from 'react-router-dom';
import paintingData from '../data/index.json';

function PaintingPage() {
  const { paintingPage } = paintingData;
  const [selectedImage, setSelectedImage] = useState(null);
  const [favorites, setFavorites] = useState([]);

  // Load favorites from localStorage
  useState(() => {
    const savedFavorites = localStorage.getItem('artStudio-favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Toggle favorite status
  const toggleFavorite = (classId) => {
    let newFavorites;
    if (favorites.includes(classId)) {
      newFavorites = favorites.filter(id => id !== classId);
    } else {
      newFavorites = [...favorites, classId];
    }
    setFavorites(newFavorites);
    localStorage.setItem('artStudio-favorites', JSON.stringify(newFavorites));
  };

  const openModal = (imageSrc) => {
    setSelectedImage(imageSrc);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="painting-page">
      {/* Hero Section */}
      <section 
        className="page-hero"
        style={{ backgroundImage: `url('${paintingPage.hero.backgroundImage}')` }}
      >
        <div className="hero-overlay">
          <h1 className="hero-title">{paintingPage.hero.title}</h1>
          <p className="hero-subtitle">{paintingPage.hero.subtitle}</p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="intro-section">
        <div className="container">
          <div className="intro-content">
            <div className="intro-text">
              <h2>{paintingPage.intro.title}</h2>
              <p>{paintingPage.intro.content}</p>
            </div>
            <div className="intro-image">
              <img src={paintingPage.intro.image} alt="Painting class" />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Painting Categories</h2>
          <div className="categories-list">
            {paintingPage.categories.map((category, index) => (
              <div key={category.id} className={`category-item ${index % 2 === 1 ? 'reverse' : ''}`}>
                <div className="category-image">
                  <img src={category.image} alt={category.title} />
                </div>
                <div className="category-content">
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section">
        <div className="container">
          <h2 className="section-title">{paintingPage.gallery.title}</h2>
          <div className="gallery-grid">
            {paintingPage.gallery.images.map((image, index) => (
              <div 
                key={index}
                className="gallery-item"
                onClick={() => openModal(image)}
              >
                <img src={image} alt={`Gallery ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="schedule-section">
        <div className="container">
          <h2 className="section-title">{paintingPage.schedule.title}</h2>
          <div className="schedule-grid">
            {paintingPage.schedule.classes.map(classItem => (
              <div key={classItem.id} className="schedule-card">
                <div className="schedule-header">
                  <h3>{classItem.time}</h3>
                  <button 
                    onClick={() => toggleFavorite(classItem.id)}
                    className={`favorite-btn ${favorites.includes(classItem.id) ? 'favorited' : ''}`}
                  >
                    {favorites.includes(classItem.id) ? '❤️' : '🤍'}
                  </button>
                </div>
                <div className="schedule-details">
                  <p><strong>Instructor:</strong> {classItem.instructor}</p>
                  <p><strong>Level:</strong> {classItem.level}</p>
                  <p><strong>Duration:</strong> {classItem.duration}</p>
                </div>
                <Link to="/bookings" className="book-btn">
                  Book Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={closeModal}>✕</button>
            <img src={selectedImage} alt="Enlarged view" />
          </div>
        </div>
      )}
    </div>
  );
}

export default PaintingPage;