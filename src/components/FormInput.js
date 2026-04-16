import React from 'react';

// Form Input Component
const FormInput = ({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  required = false,
  disabled = false,
  ...props
}) => {
  return (
    <div className="lovitas-field-group">
      {label && (
        <label className="lovitas-label">
          {label}
          {required && <span className="lovitas-required">*</span>}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`lovitas-date-input ${error ? 'lovitas-date-input-error' : ''} ${disabled ? 'lovitas-date-input-disabled' : ''}`}
        {...props}
      />
      {error && <p className="lovitas-field-error">{error}</p>}
    </div>
  );
};

export default FormInput;
