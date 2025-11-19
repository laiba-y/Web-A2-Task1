import { useState, useEffect } from 'react';
import AIChatBox from '../components/AIChatBox';
import ProcessStep from '../components/ProcessStep';
import TestimonialCard from '../components/TestimonialCard';
import homeData from '../data/index.json';

function HomePage() {
  const [weather, setWeather] = useState(null);
  const [weatherError, setWeatherError] = useState(false);
  const { homePage, process, about, testimonials } = homeData;

  // Public API Integration - Weather with error handling
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Using a free weather API that doesn't require API key
        const response = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=33.69&longitude=73.06&current_weather=true'
        );
        
        if (!response.ok) {
          throw new Error('Weather API not available');
        }
        
        const data = await response.json();
        
        // Check if we have valid weather data
        if (data && data.current_weather) {
          setWeather({
            temperature: data.current_weather.temperature,
            description: 'clear', // Open-Meteo doesn't provide descriptions, so we'll use a default
            name: 'Islamabad'
          });
        } else {
          throw new Error('Invalid weather data');
        }
        
      } catch (error) {
        console.log('Weather API error - using demo data:', error.message);
        setWeatherError(true);
        // Demo data for development
        setWeather({ 
          temperature: 22, 
          description: 'sunny',
          name: 'Islamabad'
        });
      }
    };
    fetchWeather();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section 
        className="hero-section"
        style={{ backgroundImage: `url('${homePage.backgroundImage}')` }}
      >
        <div className="hero-overlay">
          <h1 className="hero-title">{homePage.title}</h1>
          <p className="hero-subtitle">{homePage.subtitle}</p>
          
          {weather && (
            <div className="weather-widget">
              <p>
                📍 {weather.name}: {Math.round(weather.temperature)}°C, {weather.description}
                {weatherError && ' (Demo Data)'}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* AI Chat Section */}
      <section className="ai-chat-section">
        <div className="container">
          <h2 className="section-title">Ask Our Creative Assistant</h2>
          <AIChatBox />
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="container">
          <h1 className="section-title">{process.title}</h1>
          <div className="process-grid">
            {process.steps.map(step => (
              <ProcessStep key={step.id} step={step} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <h1 className="section-title">{about.title}</h1>
          <p className="about-content">{about.content}</p>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <h1 className="section-title">{testimonials.title}</h1>
          <div className="testimonials-grid">
            {testimonials.items.map(testimonial => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;