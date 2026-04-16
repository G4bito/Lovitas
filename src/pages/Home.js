import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Home = () => {
  const { isGuest } = useAuth();

  const services = [
    {
      id: 1,
      name: 'Day Tour',
      description: 'Enjoy a full day of swimming, relaxation and fun at our beautiful pool facilities',
      icon: '🏊',
      duration: '8 hrs',
      color: 'var(--resort-ocean-pale)',
    },
    {
      id: 2,
      name: 'Cottage Rental',
      description: 'Private native-style cottages perfect for families and group gatherings',
      icon: '🏡',
      duration: 'Full Day',
      color: 'var(--resort-palm-pale)',
    },
    {
      id: 3,
      name: 'Events & Functions',
      description: 'Host your celebrations, reunions, and special events in our scenic venue',
      icon: '🎉',
      duration: 'Custom',
      color: 'var(--resort-sand)',
    },
    {
      id: 4,
      name: 'Overnight Stay',
      description: 'Experience the serenity of Laua-an with our comfortable overnight packages',
      icon: '🌙',
      duration: 'Overnight',
      color: 'var(--resort-ocean-pale)',
    },
  ];

  return (
    <div className="lovitas-home">
      {/* Hero */}
      <section className="lovitas-hero">
        <div className="lovitas-hero-orb lovitas-hero-orb-1" />
        <div className="lovitas-hero-orb lovitas-hero-orb-2" />
        <div className="lovitas-hero-orb lovitas-hero-orb-3" />

        <div className="lovitas-hero-content">
          <div className="lovitas-hero-eyebrow">
            🌴 Guinbangaan, Laua-an, Antique
          </div>
          <h1 className="lovitas-hero-title">
            Escape to{' '}
            <em className="lovitas-hero-em">paradise</em>{' '}
            in the heart of Antique
          </h1>
          <p className="lovitas-hero-desc">
            Lovitas Resort and Recreation Center offers a refreshing getaway surrounded by lush nature. 
            Book your visit effortlessly and create lasting memories with family and friends.
          </p>
          {isGuest ? (
            <div className="lovitas-hero-actions">
              <Link to="/register" className="lovitas-primary-btn lovitas-hero-cta">
                Reserve Your Spot
              </Link>
              <Link to="/login" className="lovitas-ghost-btn">
                Sign In
              </Link>
            </div>
          ) : (
            <Link to="/booking" className="lovitas-primary-btn lovitas-hero-cta">
              🏖 Book Now
            </Link>
          )}
        </div>

        <div className="lovitas-hero-visual">
          <div className="lovitas-hero-card-float lovitas-hero-card-float-3">
            <div className="lovitas-hero-card-stat">4.9★</div>
            <div className="lovitas-hero-card-label">Guest Rating</div>
          </div>
          <div className="lovitas-hero-center-circle">Lovitas</div>
          <div className="lovitas-hero-card-float lovitas-hero-card-float-1">
            <span className="lovitas-hero-card-icon">✓</span>
            <span>Booking confirmed!</span>
          </div>
          <div className="lovitas-hero-card-float lovitas-hero-card-float-2">
            <span className="lovitas-hero-card-icon">🏊</span>
            <span>Pools open today</span>
          </div>
        </div>
      </section>

      {/* Location strip */}
      <div className="lovitas-location-strip">
        {[
          { icon: '📍', text: 'Guinbangaan, Laua-an, Antique' },
          { icon: '🌊', text: 'Olympic-size Swimming Pool' },
          { icon: '🌿', text: 'Lush Tropical Setting' },
          { icon: '🏡', text: 'Native Cottages Available' },
        ].map((item, i) => (
          <div key={i} className="lovitas-location-item">
            <span>{item.icon}</span>
            <span>{item.text}</span>
          </div>
        ))}
      </div>

      {/* Services */}
      <section className="lovitas-section">
        <div className="lovitas-section-inner">
          <div className="lovitas-section-header">
            <span className="lovitas-section-eyebrow">What we offer</span>
            <h2 className="lovitas-section-title">Resort <em>Experiences</em></h2>
            <p className="lovitas-section-desc">
              From leisurely day tours to memorable overnight stays, every visit to Lovitas is designed for pure enjoyment.
            </p>
          </div>
          <div className="lovitas-services-grid">
            {services.map((service, i) => (
              <div
                key={service.id}
                className="lovitas-service-card"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="lovitas-service-icon-wrap" style={{ background: service.color }}>
                  <span className="lovitas-service-icon">{service.icon}</span>
                </div>
                <div className="lovitas-service-body">
                  <h3 className="lovitas-service-name">{service.name}</h3>
                  <p className="lovitas-service-desc">{service.description}</p>
                </div>
                <div className="lovitas-service-footer">
                  <span className="lovitas-duration-badge">{service.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="lovitas-features-section">
        <div className="lovitas-section-inner lovitas-features-section-inner">
          <div className="lovitas-section-header">
            <span className="lovitas-section-eyebrow">Why Choose Lovitas</span>
            <h2 className="lovitas-section-title">Your <em>perfect escape</em> awaits</h2>
            <p className="lovitas-section-desc">Experience nature, fun, and relaxation all in one beautiful destination.</p>
          </div>
          <div className="lovitas-features-grid">
            <div className="lovitas-feature">
              <div className="lovitas-feature-num">01</div>
              <h3 className="lovitas-feature-title">Natural Beauty</h3>
              <p className="lovitas-feature-desc">
                Set in the scenic hills of Laua-an, surrounded by lush greenery and the serene landscapes of Antique province.
              </p>
            </div>
            <div className="lovitas-feature">
              <div className="lovitas-feature-num">02</div>
              <h3 className="lovitas-feature-title">Easy Booking</h3>
              <p className="lovitas-feature-desc">
                Reserve your slot in minutes. Choose your date, preferred service, and receive confirmation straight to your inbox.
              </p>
            </div>
            <div className="lovitas-feature">
              <div className="lovitas-feature-num">03</div>
              <h3 className="lovitas-feature-title">Family-Friendly</h3>
              <p className="lovitas-feature-desc">
                Safe, clean, and welcoming for all ages — from little swimmers to grandparents enjoying a relaxing getaway.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      {isGuest && (
        <section className="lovitas-cta-section">
          <div className="lovitas-section-inner">
            <div className="lovitas-cta-card">
              <div className="lovitas-cta-orb" />
              <div className="lovitas-cta-orb-2" />
              <span className="lovitas-section-eyebrow lovitas-cta-eyebrow">Ready to dive in?</span>
              <h2 className="lovitas-cta-title">Start planning your getaway today</h2>
              <p className="lovitas-cta-desc">
                Join hundreds of happy visitors who've made Lovitas their favorite destination in Antique.
              </p>
              <div className="lovitas-hero-actions lovitas-cta-actions-centered">
                <Link to="/register" className="lovitas-cta-btn-white">
                  🌴 Create Free Account
                </Link>
                <Link to="/login" className="lovitas-cta-btn-outline">
                  Already a member?
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;