import { useState } from 'react';
import { Link } from 'react-router-dom';
import guitarData from '../data/index.json';

function GuitarPage() {
  const { guitarPage } = guitarData;
  const [selectedStyle, setSelectedStyle] = useState('all');

  const filteredStyles = selectedStyle === 'all' 
    ? guitarPage.styles.items 
    : guitarPage.styles.items.filter(style => 
        style.title.toLowerCase().includes(selectedStyle.toLowerCase())
      );

  return (
    <div className="guitar-page">
      {/* Hero Section */}
      <section 
        className="page-hero"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('${guitarPage.hero.backgroundImage}')` }}
      >
        <div className="hero-overlay">
          <h1 className="hero-title">{guitarPage.hero.title}</h1>
          <p className="hero-subtitle">{guitarPage.hero.subtitle}</p>
          {/*<Link to="#schedule" className="hero-btn">View Schedule</Link>*/}
        </div>
      </section>

      {/* Description Section */}
      <section className="description-section">
        <div className="container">
          <div className="description-content">
            <div className="description-text">
              <h2>{guitarPage.description.title}</h2>
              {guitarPage.description.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div className="description-image">
              <img src={guitarPage.description.image} alt="Guitar Studio" />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section">
        <div className="container">
          <h2 className="section-title">{guitarPage.gallery.title}</h2>
          <div className="gallery-grid">
            {guitarPage.gallery.items.map((item, index) => (
              <div key={index} className="gallery-item">
                <img src={item.image} alt={item.caption} />
                <div className="gallery-caption">{item.caption}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Styles Section with Filter */}
      <section className="styles-section">
        <div className="container">
          <h2 className="section-title">{guitarPage.styles.title}</h2>
          
          {/* Style Filter */}
          <div className="filter-buttons">
            <button
              onClick={() => setSelectedStyle('all')}
              className={`filter-btn ${selectedStyle === 'all' ? 'active' : ''}`}
            >
              All Styles
            </button>
            <button
              onClick={() => setSelectedStyle('acoustic')}
              className={`filter-btn ${selectedStyle === 'acoustic' ? 'active' : ''}`}
            >
              Acoustic
            </button>
            <button
              onClick={() => setSelectedStyle('electric')}
              className={`filter-btn ${selectedStyle === 'electric' ? 'active' : ''}`}
            >
              Electric
            </button>
            <button
              onClick={() => setSelectedStyle('fingerstyle')}
              className={`filter-btn ${selectedStyle === 'fingerstyle' ? 'active' : ''}`}
            >
              Fingerstyle
            </button>
          </div>

          <div className="styles-grid">
            {filteredStyles.map((style, index) => (
              <div key={index} className="style-card">
                <div className="style-icon">
                  <i className={style.icon}></i>
                </div>
                <h3>{style.title}</h3>
                <p>{style.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="schedule" className="schedule-section">
        <div className="container">
          <h2 className="section-title">{guitarPage.schedule.title}</h2>
          <div className="schedule-grid">
            {guitarPage.schedule.classes.map(classItem => (
              <div key={classItem.id} className="schedule-card">
                <h3>{classItem.time}</h3>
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
    </div>
  );
}

export default GuitarPage;