import React from 'react';

// Loading Spinner Component
const LoadingSpinner = ({ size = 'md', text = 'Loading...' }) => {
  const sizeClass = {
    sm: 'lovitas-spinner-sm',
    md: 'lovitas-spinner-md',
    lg: 'lovitas-spinner-lg',
  }[size];

  return (
    <div className="lovitas-spinner">
      <div className={`lovitas-spinner-ring ${sizeClass}`}></div>
      {text && <p className="lovitas-spinner-text">{text}</p>}
    </div>
  );
};

export default LoadingSpinner;
