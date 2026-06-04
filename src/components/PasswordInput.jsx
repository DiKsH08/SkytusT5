import React, { useState } from 'react';
import '../styles/PasswordInput.css';
import ErrorMessage from './ErrorMessage';
import PasswordStrengthIndicator from './PasswordStrengthIndicator';

const PasswordInput = ({
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  required = false
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="password-field-container">
      <label htmlFor={name} className="input-label">
        {label}
        {required && <span className="required-asterisk">*</span>}
      </label>
      <div className="password-input-wrapper">
        <input
          id={name}
          type={showPassword ? 'text' : 'password'}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          className={`password-field ${error ? 'input-error' : ''}`}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${name}-error` : undefined}
        />
        <button
          type="button"
          className="toggle-password-btn"
          onClick={togglePasswordVisibility}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
          {showPassword ? '🙈' : '👁️'}
        </button>
      </div>
      <PasswordStrengthIndicator password={value} />
      {error && <ErrorMessage id={`${name}-error`} message={error} />}
    </div>
  );
};

export default PasswordInput;
