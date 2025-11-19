import { useState } from 'react';
import { Link } from 'react-router-dom';
import servicesData from '../data/index.json';

function ServicesPage() {
  const { servicesPage } = servicesData;
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredServices = servicesPage.services.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                           service.title.toLowerCase().includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="container">
          <h1 className="page-title">{servicesPage.title}</h1>
          
          {/* Search and Filter */}
          <div className="search-filter-bar">
            <div className="search-container">
              <input
                type="text"
                placeholder="Search services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            
            <div className="filter-buttons">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
              >
                All
              </button>
              <button
                onClick={() => setSelectedCategory('painting')}
                className={`filter-btn ${selectedCategory === 'painting' ? 'active' : ''}`}
              >
                Painting
              </button>
              <button
                onClick={() => setSelectedCategory('guitar')}
                className={`filter-btn ${selectedCategory === 'guitar' ? 'active' : ''}`}
              >
                Guitar
              </button>
              <button
                onClick={() => setSelectedCategory('dance')}
                className={`filter-btn ${selectedCategory === 'dance' ? 'active' : ''}`}
              >
                Dance
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Sections */}
      <section className="services-list">
        <div className="container">
          {filteredServices.map((service, index) => (
            <div key={service.id} className={`service-item ${service.reverse ? 'reverse' : ''}`}>
              <div className="service-image">
                <img src={service.image} alt={service.title} />
              </div>
              <div className="service-content">
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <Link to={service.link} className="service-btn">
                  {service.buttonText} →
                </Link>
              </div>
            </div>
          ))}
          
          {filteredServices.length === 0 && (
            <div className="no-results">
              <p>No services found matching your criteria.</p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
                className="reset-btn"
              >
                Show All Services
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-section">
        <div className="container">
          <h2 className="section-title">{servicesPage.whyChooseUs.title}</h2>
          <div className="reasons-grid">
            {servicesPage.whyChooseUs.reasons.map(reason => (
              <div key={reason.id} className="reason-card">
                <div className="reason-icon">✨</div>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServicesPage;