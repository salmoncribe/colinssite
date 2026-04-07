import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="nav-logo" style={{ marginBottom: '1rem', display: 'flex' }}>
              <span className="logo-carson">CARSON</span>
              <span className="logo-detailing">DETAILING CO.</span>
            </Link>
            <p className="footer-desc">
              Premium automotive detailing delivering concours-quality results directly to your driveway.
            </p>
          </div>
          
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/services">Services Offered</Link></li>
              <li><Link to="/about">About Carson Detailing</Link></li>
              <li><Link to="/booking">Request a Quote</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Details</h4>
            <ul className="contact-list">
              <li><MapPin size={16} /> <span>Mobile Service Area</span></li>
              <li><Phone size={16} /> <span>(806) 217-2448</span></li>
              <li><Mail size={16} /> <span>thegoatcolin@gmail.com</span></li>
              <li><Clock size={16} /> <span>Mon–Sat: 7AM - 7PM</span></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Carson Detailing Co. All rights reserved.</p>
          <div className="footer-badges">
            <span>Fully Insured</span>
            <span className="dot">•</span>
            <span>Professional Grade</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
