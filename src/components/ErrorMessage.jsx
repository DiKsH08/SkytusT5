import React from 'react';
import '../styles/ErrorMessage.css';

const ErrorMessage = ({ message, id }) => {
  if (!message) return null;

  return (
    <div id={id} className="error-message">
      <span className="error-icon">⚠️</span>
      <span className="error-text">{message}</span>
    </div>
  );
};

export default ErrorMessage;
