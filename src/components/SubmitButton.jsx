import React from 'react';
import '../styles/SubmitButton.css';

const SubmitButton = ({ isLoading = false, disabled = false, text = 'Submit' }) => {
  return (
    <button
      type="submit"
      className="submit-button"
      disabled={disabled || isLoading}
      aria-busy={isLoading}
    >
      {isLoading ? (
        <>
          <span className="spinner"></span>
          Submitting...
        </>
      ) : (
        text
      )}
    </button>
  );
};

export default SubmitButton;
