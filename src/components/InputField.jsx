import React from 'react';
import '../styles/InputField.css';
import ErrorMessage from './ErrorMessage';

const InputField = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  required = false
}) => {
  return (
    <div className="input-field-container">
      <label htmlFor={name} className="input-label">
        {label}
        {required && <span className="required-asterisk">*</span>}
      </label>
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        className={`input-field ${error ? 'input-error' : ''}`}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && <ErrorMessage id={`${name}-error`} message={error} />}
    </div>
  );
};

export default InputField;
