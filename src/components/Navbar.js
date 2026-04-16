import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

// Navigation Bar Component
const Navbar = () => {
  const { currentUser, userRole, logout, isGuest } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <nav style={{ background: 'var(--resort-cream)', borderBottom: '1px solid var(--resort-border)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
            <div style={{
              width: '36px',
              height: '36px',
              background: 'linear-gradient(135deg, var(--resort-ocean) 0%, var(--resort-palm) 100%)',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: '600',
              fontSize: '1.1rem',
              boxShadow: '0 4px 14px rgba(26, 107, 124, 0.35)',
            }}>
              L
            </div>
            <span style={{ fontSize: '1.3rem', fontWeight: '300', color: 'var(--resort-ink)', letterSpacing: '0.02em', fontFamily: 'var(--font-display)' }}>Lovitas</span>
          </Link>

          {/* Desktop Menu */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
            <Link
              to="/"
              style={{ color: 'var(--resort-text)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500', transition: 'color 0.2s' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--resort-ocean)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--resort-text)'}
            >
              Home
            </Link>

            {!isGuest && (
              <>
                <Link
                  to="/booking"
                  style={{ color: 'var(--resort-text)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => e.target.style.color = 'var(--resort-ocean)'}
                  onMouseLeave={(e) => e.target.style.color = 'var(--resort-text)'}
                >
                  Book Now
                </Link>
                <Link
                  to="/dashboard"
                  style={{ color: 'var(--resort-text)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => e.target.style.color = 'var(--resort-ocean)'}
                  onMouseLeave={(e) => e.target.style.color = 'var(--resort-text)'}
                >
                  My Bookings
                </Link>

                {userRole === 'admin' && (
                  <Link
                    to="/admin"
                    style={{ color: 'var(--resort-ocean)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--resort-palm)'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--resort-ocean)'}
                  >
                    Admin Panel
                  </Link>
                )}
              </>
            )}
          </div>

          {/* Auth Buttons & Mobile Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Desktop Auth Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {isGuest ? (
                <>
                  <Link
                    to="/login"
                    style={{ color: 'var(--resort-text)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500', transition: 'color 0.2s', padding: '8px 16px' }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--resort-ocean)'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--resort-text)'}
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="lovitas-primary-btn"
                    style={{ fontSize: '0.85rem', padding: '10px 24px' }}
                  >
                    Get Started
                  </Link>
                </>
              ) : (
                <>
                  <span style={{ fontSize: '0.85rem', color: 'var(--resort-muted)' }}>
                    {currentUser?.email}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="lovitas-ghost-btn"
                    style={{ fontSize: '0.85rem', padding: '10px 24px' }}
                  >
                    Sign Out
                  </button>
                </>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{ 
                display: 'none',
                background: 'none', 
                border: 'none', 
                cursor: 'pointer',
                padding: '8px',
                color: 'var(--resort-text)',
              }}
              className="md:hidden"
            >
              <svg
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div style={{ paddingBottom: '20px', borderTop: '1px solid var(--resort-border)' }}>
            <Link
              to="/"
              style={{ display: 'block', color: 'var(--resort-text)', textDecoration: 'none', padding: '10px 0', fontSize: '0.9rem', fontWeight: '500' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>

            {!isGuest && (
              <>
                <Link
                  to="/booking"
                  style={{ display: 'block', color: 'var(--resort-text)', textDecoration: 'none', padding: '10px 0', fontSize: '0.9rem', fontWeight: '500' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Book Now
                </Link>
                <Link
                  to="/dashboard"
                  style={{ display: 'block', color: 'var(--resort-text)', textDecoration: 'none', padding: '10px 0', fontSize: '0.9rem', fontWeight: '500' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>

                {userRole === 'admin' && (
                  <Link
                    to="/admin"
                    style={{ display: 'block', color: 'var(--resort-ocean)', textDecoration: 'none', padding: '10px 0', fontSize: '0.9rem', fontWeight: '500' }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Admin Panel
                  </Link>
                )}

                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  style={{ display: 'block', width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--resort-text)', padding: '10px 0', fontSize: '0.9rem', fontWeight: '500' }}
                >
                  Logout
                </button>
              </>
            )}

            {isGuest && (
              <>
                <Link
                  to="/login"
                  style={{ display: 'block', color: 'var(--resort-text)', textDecoration: 'none', padding: '10px 0', fontSize: '0.9rem', fontWeight: '500' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  style={{ display: 'block', color: 'var(--resort-text)', textDecoration: 'none', padding: '10px 0', fontSize: '0.9rem', fontWeight: '500' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
