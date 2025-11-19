import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

function Header({ theme, toggleTheme }) {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/painting', label: 'Painting' },
    { path: '/dance', label: 'Dance' },
    { path: '/guitar', label: 'Guitar' },
    { path: '/bookings', label: 'Bookings' }
  ];

  return (
    <header className="header">
      <div className="container">
        <div className="logo">🎨 Art Studio</div>
        
        <nav className={`desktop-nav ${isMenuOpen ? 'mobile-open' : ''}`}>
          <ul>
            {navItems.map(item => (
              <li key={item.path}>
                <Link 
                  to={item.path} 
                  className={location.pathname === item.path ? 'active' : ''}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-controls">
          <button
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            ☰ Menu
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;