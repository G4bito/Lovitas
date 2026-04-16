import React from 'react';

// Toast Notification Component
const Toast = ({ id, message, type = 'success', onClose }) => {
  const iconSymbols = {
    success: '✓',
    error: '✕',
    info: 'ⓘ',
    warning: '⚠',
  };

  return (
    <div className={`lovitas-toast lovitas-toast-${type}`}>
      <span className="lovitas-toast-icon">{iconSymbols[type]}</span>
      <span className="lovitas-toast-message">{message}</span>
      <button
        onClick={() => onClose(id)}
        className="lovitas-toast-close"
        aria-label="Close toast"
      >
        ×
      </button>
    </div>
  );
};

// Toast Container Component
export const ToastContainer = ({ toasts, onClose }) => {
  return (
    <div className="lovitas-toast-container">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          id={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={onClose}
        />
      ))}
    </div>
  );
};

export default Toast;
