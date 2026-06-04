import React from 'react';
import '../styles/SuccessMessage.css';

const SuccessMessage = ({ message }) => {
  if (!message) return null;

  return (
    <div className="success-message">
      <span className="success-icon">✓</span>
      <span className="success-text">{message}</span>
    </div>
  );
};

export default SuccessMessage;
