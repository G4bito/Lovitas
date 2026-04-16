import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const BookingSuccess = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  useEffect(() => {
    // Redirect to login if not authenticated
    if (!currentUser) {
      navigate('/login');
    }
  }, [currentUser, navigate]);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, var(--resort-cream) 0%, var(--resort-ocean-pale) 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{
        background: 'var(--resort-white)',
        borderRadius: 'var(--radius-xl)',
        padding: '60px 40px',
        textAlign: 'center',
        maxWidth: '500px',
        boxShadow: '0 10px 40px rgba(26, 107, 124, 0.15)',
      }}>
        {/* Success Icon Animation */}
        <div style={{
          width: '80px',
          height: '80px',
          background: 'linear-gradient(135deg, var(--resort-palm) 0%, #4CAF50 100%)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '3rem',
          margin: '0 auto 24px',
          animation: 'scaleIn 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
        }}>
          ✓
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '2.2rem',
          fontWeight: '600',
          color: 'var(--resort-ink)',
          margin: '0 0 12px',
          letterSpacing: '-0.01em',
        }}>
          Booking Submitted!
        </h1>

        <p style={{
          fontSize: '1.05rem',
          color: 'var(--resort-muted)',
          margin: '0 0 32px',
          lineHeight: '1.75',
        }}>
          Your reservation request has been successfully submitted. Our team will review and confirm your booking shortly.
        </p>

        <div style={{
          background: 'var(--resort-ocean-pale)',
          border: '1px solid var(--resort-ocean)',
          borderRadius: 'var(--radius-lg)',
          padding: '20px',
          marginBottom: '32px',
        }}>
          <p style={{ margin: '0 0 8px', fontSize: '0.9rem', fontWeight: '600', color: 'var(--resort-ocean)' }}>
            📧 Confirmation Email
          </p>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--resort-text)' }}>
            A confirmation email has been sent to <strong>{currentUser?.email}</strong>
          </p>
        </div>

        <div style={{
          background: 'var(--resort-palm-pale)',
          border: '1px solid var(--resort-palm)',
          borderRadius: 'var(--radius-lg)',
          padding: '20px',
          marginBottom: '32px',
        }}>
          <p style={{ margin: '0 0 8px', fontSize: '0.9rem', fontWeight: '600', color: 'var(--resort-palm)' }}>
            ⏱️ What's Next?
          </p>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--resort-text)' }}>
            You'll receive an email notification within 24 hours with your booking status.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <Link
            to="/dashboard"
            className="lovitas-primary-btn"
            style={{ textDecoration: 'none', display: 'inline-block', padding: '12px 32px' }}
          >
            View My Bookings
          </Link>
          <Link
            to="/"
            className="lovitas-ghost-btn"
            style={{ textDecoration: 'none', display: 'inline-block', padding: '12px 32px' }}
          >
            Return Home
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes scaleIn {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          50% {
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default BookingSuccess;
