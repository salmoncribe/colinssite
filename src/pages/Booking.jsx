import { useState } from 'react';
import { Calendar, Clock, Car, Info } from 'lucide-react';
import './pages.css';

const Booking = () => {
  const [step, setStep] = useState(1);

  // This is a framework page - logic is excluded intentionally
  const handleNext = (e) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
  };

  return (
    <div className="page-booking animate-fade-in">
      <div className="container">
        
        <div className="booking-header text-center">
          <h1 className="heading-xl">Request a Quote</h1>
          <p className="subtitle">Tell us about your vehicle and we'll get back to you with a custom estimate.</p>
        </div>

        <div className="booking-framework">
          
          <div className="booking-steps">
            <div className={`step ${step >= 1 ? 'active' : ''}`}>
              <div className="step-num">1</div>
              <span>Vehicle</span>
            </div>
            <div className={`step-line ${step >= 2 ? 'active' : ''}`}></div>
            <div className={`step ${step >= 2 ? 'active' : ''}`}>
              <div className="step-num">2</div>
              <span>Time</span>
            </div>
            <div className={`step-line ${step >= 3 ? 'active' : ''}`}></div>
            <div className={`step ${step >= 3 ? 'active' : ''}`}>
              <div className="step-num">3</div>
              <span>Details</span>
            </div>
          </div>

          <div className="glass-card booking-card">
            
            {step === 1 && (
              <div className="step-content animate-fade-in">
                <h3 className="heading-md">Tell us about your vehicle</h3>
                
                <div className="form-group">
                  <label className="form-label">Vehicle Make & Model</label>
                  <input type="text" className="form-input" placeholder="e.g. Porsche 911 GT3" />
                </div>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Vehicle Year</label>
                    <input type="text" className="form-input" placeholder="e.g. 2023" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Current Condition</label>
                    <select className="form-input">
                      <option>Like New</option>
                      <option>Lightly Used</option>
                      <option>Needs TLC</option>
                      <option>Heavy Dirt/Stains</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">What are you interested in?</label>
                  <select className="form-input">
                    <option>Full Detail (Inside & Out)</option>
                    <option>Paint Correction & Polish</option>
                    <option>Ceramic Coating</option>
                    <option>Interior Deep Clean</option>
                    <option>Custom Package</option>
                  </select>
                </div>

                <button className="btn btn-primary" onClick={handleNext} style={{width: '100%', marginTop: '2rem'}}>Next: Availability</button>
              </div>
            )}

            {step === 2 && (
              <div className="step-content animate-fade-in">
                <h3 className="heading-md">When works best for you?</h3>
                <div className="form-group">
                  <label className="form-label">Preferred Date (Optional)</label>
                  <input type="date" className="form-input" />
                </div>
                <div className="form-group">
                  <label className="form-label">Ideal Timeframe</label>
                  <select className="form-input">
                    <option>As soon as possible</option>
                    <option>Sometime this week</option>
                    <option>Sometime next week</option>
                    <option>Flexible</option>
                  </select>
                </div>
                <div className="flex-between">
                  <button className="btn btn-outline" onClick={() => setStep(1)}>Back</button>
                  <button className="btn btn-primary" onClick={handleNext}>Next: Contact Details</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="step-content animate-fade-in">
                <h3 className="heading-md">Your Details</h3>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input type="text" className="form-input" placeholder="John Doe" />
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input type="tel" className="form-input" placeholder="(555) 000-0000" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input type="email" className="form-input" placeholder="john@example.com" />
                  </div>
                </div>
                
                <div className="form-group">
                  <label className="form-label">Any specific concerns? (Optional)</label>
                  <textarea className="form-input" placeholder="Pet hair, specific scratch, etc." rows="3"></textarea>
                </div>
                
                <div className="info-box">
                  <Info size={18} />
                  <span>Submitting this form does not commit you to an appointment. We will review your details and reach out with a personalized quote.</span>
                </div>

                <div className="flex-between" style={{marginTop: '2rem'}}>
                  <button className="btn btn-outline" onClick={() => setStep(2)}>Back</button>
                  <button className="btn btn-gold" onClick={() => alert("Quote request ready to be wired to the lead management system!")}>Submit Request</button>
                </div>
              </div>
            )}

          </div>
        </div>
        
      </div>
    </div>
  );
};

export default Booking;
