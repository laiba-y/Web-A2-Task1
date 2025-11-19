import { useState } from 'react';
import { Link } from 'react-router-dom';
import danceData from '../data/index.json';

function DancePage() {
  const { dancePage } = danceData;
  const [selectedLevel, setSelectedLevel] = useState('all');

  const filteredClasses = selectedLevel === 'all' 
    ? dancePage.schedule.classes 
    : dancePage.schedule.classes.filter(classItem => 
        classItem.level.toLowerCase().includes(selectedLevel.toLowerCase())
      );

  return (
    <div className="dance-page">
      {/* Hero Section */}
      <section 
        className="page-hero"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('${dancePage.hero.backgroundImage}')` }}
      >
        <div className="hero-overlay">
          <h1 className="hero-title">{dancePage.hero.title}</h1>
          <p className="hero-subtitle">{dancePage.hero.subtitle}</p>
          {/*<Link to="#schedule" className="hero-btn">View Schedule</Link>*/}
        </div>
      </section>

      {/* Description Section */}
      <section className="description-section">
        <div className="container">
          <div className="description-content">
            <div className="description-text">
              <h2>{dancePage.description.title}</h2>
              <p>{dancePage.description.content}</p>
            </div>
            <div className="description-image">
              <img src={dancePage.description.image} alt="Dance Studio" />
            </div>
          </div>
        </div>
      </section>

     {/* VIDEO SECTION - Dance Class Demonstration */}
<section className="video-section">
  <div className="container">
    <h2 className="section-title">Dance Class Demonstration</h2>
    <p className="video-description">Watch our beginner dance class in action and see the fun learning environment!</p>
    <div className="video-container">
      <iframe
        width="100%"
        height="400"
        src="https://www.youtube.com/embed/EAfrIIZdOLE"
        title="Dance Class Tutorial"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  </div>
</section>

      {/* Gallery Section */}
      <section className="gallery-section">
        <div className="container">
          <h2 className="section-title">{dancePage.gallery.title}</h2>
          <div className="gallery-grid">
            {dancePage.gallery.items.map((item, index) => (
              <div key={index} className="gallery-item">
                <img src={item.image} alt={item.caption} />
                <div className="gallery-caption">{item.caption}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dance Styles Section */}
      <section className="styles-section">
        <div className="container">
          <h2 className="section-title">{dancePage.styles.title}</h2>
          <div className="styles-grid">
            {dancePage.styles.items.map((style, index) => (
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

      {/* Schedule Section with Filter */}
      <section id="schedule" className="schedule-section">
        <div className="container">
          <h2 className="section-title">{dancePage.schedule.title}</h2>
          
          {/* Level Filter */}
          <div className="filter-buttons">
            <button
              onClick={() => setSelectedLevel('all')}
              className={`filter-btn ${selectedLevel === 'all' ? 'active' : ''}`}
            >
              All Levels
            </button>
            <button
              onClick={() => setSelectedLevel('beginner')}
              className={`filter-btn ${selectedLevel === 'beginner' ? 'active' : ''}`}
            >
              Beginner
            </button>
            <button
              onClick={() => setSelectedLevel('intermediate')}
              className={`filter-btn ${selectedLevel === 'intermediate' ? 'active' : ''}`}
            >
              Intermediate
            </button>
            <button
              onClick={() => setSelectedLevel('advanced')}
              className={`filter-btn ${selectedLevel === 'advanced' ? 'active' : ''}`}
            >
              Advanced
            </button>
          </div>

          <div className="schedule-grid">
            {filteredClasses.map(classItem => (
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

          {filteredClasses.length === 0 && (
            <div className="no-results">
              <p>No classes found for the selected level.</p>
              <button 
                onClick={() => setSelectedLevel('all')}
                className="reset-btn"
              >
                Show All Classes
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default DancePage;