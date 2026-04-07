import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Clock, CheckCircle } from 'lucide-react';
import './pages.css';

const Home = () => {
  return (
    <div className="page-home animate-fade-in">
      
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-badge">PREMIUM MOBILE DETAILING</div>
            <h1 className="heading-xl">
              Flawless Finish.<br />
              <span className="text-gradient">Every Time.</span>
            </h1>
            <p className="hero-subtitle">
              We bring concours-quality automotive detailing directly to your driveway. Professional results, zero hassle.
            </p>
            <div className="hero-ctas">
              <Link to="/booking" className="btn btn-primary">
                Request a Quote <ArrowRight size={18} />
              </Link>
              <Link to="/services" className="btn btn-outline">
                View Packages
              </Link>
            </div>
            
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-val">5★</span>
                <span className="stat-label">Average Rating</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat">
                <span className="stat-val">300+</span>
                <span className="stat-label">Happy Clients</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUE PROPOSITION */}
      <section className="section bg-card">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '4rem' }}>
            <h2 className="heading-lg">Why Carson Detailing?</h2>
            <p className="subtitle">We treat your investment with the respect it deserves.</p>
          </div>
          
          <div className="features-grid">
            <div className="glass-card">
              <div className="feature-icon"><Shield size={28} className="text-gold" /></div>
              <h3 className="heading-md">Premium Products</h3>
              <p>We use exclusively professional-grade, pH-balanced compounds safe for all finishes.</p>
            </div>
            <div className="glass-card">
              <div className="feature-icon"><Clock size={28} className="text-gold" /></div>
              <h3 className="heading-md">Mobile Service</h3>
              <p>No dropping off or waiting rooms. We arrive fully equipped at your home or office.</p>
            </div>
            <div className="glass-card">
              <div className="feature-icon"><CheckCircle size={28} className="text-gold" /></div>
              <h3 className="heading-md">Meticulous Standards</h3>
              <p>We don't cut corners. Every brush stroke and polish passes a rigorous quality check.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SAMPLE SERVICES */}
      <section className="section">
        <div className="container">
          <div className="section-header flex-between">
            <div>
              <h2 className="heading-lg">Featured Packages</h2>
              <p className="subtitle">Select the level of care your vehicle needs.</p>
            </div>
            <Link to="/services" className="btn btn-outline desktop-only">See All Pricing</Link>
          </div>
          
          <div className="services-grid">
            <div className="service-card glass-card">
              <h3 className="service-name">The Refresh</h3>
              <p className="service-desc">Perfect for routine maintenance.</p>
              <ul className="service-features">
                <li>Exterior hand wash & dry</li>
                <li>Wheel & tire detail</li>
                <li>Interior vacuum & wipe down</li>
              </ul>
            </div>
            
            <div className="service-card glass-card featured-service">
              <div className="popular-badge">Most Popular</div>
              <h3 className="service-name text-gold">Full Detail</h3>
              <p className="service-desc">The complete inside-and-out treatment.</p>
              <ul className="service-features">
                <li>Everything in The Refresh</li>
                <li>Clay bar & wax</li>
                <li>Deep interior shampoo & leather care</li>
              </ul>
            </div>
            
            <div className="service-card glass-card">
              <h3 className="service-name">Paint Correction</h3>
              <p className="service-desc">Restore that showroom shine.</p>
              <ul className="service-features">
                <li>Machine polishing</li>
                <li>Swirl & scratch removal</li>
                <li>Ceramic coating options</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
