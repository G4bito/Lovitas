import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="lovitas-error-page">
      <div className="lovitas-error-bg" />
      <div className="lovitas-error-content">
        <div className="lovitas-error-code">403</div>
        <span className="lovitas-error-icon">🏝</span>
        <h1 className="lovitas-error-title">Access Restricted</h1>
        <p className="lovitas-error-desc">
          Sorry, this area is reserved for authorized guests only. Please return to the main page or contact our team for assistance.
        </p>
        <div className="lovitas-error-actions">
          <button onClick={() => navigate(-1)} className="lovitas-ghost-btn">
            ← Go Back
          </button>
          <Link to="/" className="lovitas-primary-btn">
            🌴 Return Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;