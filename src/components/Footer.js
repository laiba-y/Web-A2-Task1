import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-section">
            <h4>Contact</h4>
            <p><i className="fas fa-envelope"></i> contact@artstudio.com</p>
            <p><i className="fas fa-phone"></i> +92 300 1234567</p>
            <p><i className="fas fa-map-marker-alt"></i> Islamabad, Pakistan</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <p><Link to="/services">Services</Link></p>
            <p><Link to="/bookings">Bookings</Link></p>
          </div>
          
          <div className="footer-section">
            <h4>Follow Us</h4>
            <p><i className="fab fa-facebook-f"></i> Facebook</p>
            <p><i className="fab fa-instagram"></i> Instagram</p>
            <p><i className="fab fa-youtube"></i> YouTube</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2025 Art Studio</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;