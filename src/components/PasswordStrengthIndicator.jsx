import React from 'react';
import '../styles/PasswordStrengthIndicator.css';
import { calculatePasswordStrength } from '../utils/validationUtils';

const PasswordStrengthIndicator = ({ password }) => {
  const { strength, score, message, color } = calculatePasswordStrength(password);

  if (!password) return null;

  return (
    <div className="password-strength-container">
      <div className="strength-bars">
        {[1, 2, 3, 4, 5].map((bar) => (
          <div
            key={bar}
            className={`strength-bar ${bar <= score ? `strength-${strength}` : 'empty'}`}
          />
        ))}
      </div>
      <span className={`strength-text strength-${strength}`}>
        Strength: {message}
      </span>
    </div>
  );
};

export default PasswordStrengthIndicator;
