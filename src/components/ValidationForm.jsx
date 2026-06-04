import React, { useState, useEffect } from 'react';
import '../styles/ValidationForm.css';
import InputField from './InputField';
import PasswordInput from './PasswordInput';
import SubmitButton from './SubmitButton';
import SuccessMessage from './SuccessMessage';
import { validateForm, validateField } from '../utils/validationUtils';

const ValidationForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('formValidationData');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setFormData(parsedData);
      } catch (error) {
        console.error('Error loading saved form data:', error);
      }
    }
  }, []);

  // Save form data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('formValidationData', JSON.stringify(formData));
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Real-time validation if field has been touched
    if (touched[name]) {
      const fieldError = validateField(name, value, formData);
      setErrors((prev) => ({
        ...prev,
        [name]: fieldError,
      }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    // Validate on blur
    const fieldError = validateField(name, formData[name], formData);
    setErrors((prev) => ({
      ...prev,
      [name]: fieldError,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate entire form
    const newErrors = validateForm(formData);
    setErrors(newErrors);

    // Mark all fields as touched
    setTouched({
      fullName: true,
      email: true,
      password: true,
      confirmPassword: true,
    });

    if (Object.keys(newErrors).length > 0) {
      console.log('Form has errors:', newErrors);
      return;
    }

    // Simulate form submission
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessMessage('✅ Form submitted successfully!');
      
      // Clear form after successful submission
      setTimeout(() => {
        setFormData({
          fullName: '',
          email: '',
          password: '',
          confirmPassword: '',
        });
        setErrors({});
        setTouched({});
        setSuccessMessage('');
        localStorage.removeItem('formValidationData');
      }, 2000);
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
    });
    setErrors({});
    setTouched({});
    setSuccessMessage('');
    localStorage.removeItem('formValidationData');
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <div className="form-header">
          <h1>Form Validation</h1>
          <p>Please fill in all the required fields</p>
        </div>

        {successMessage && <SuccessMessage message={successMessage} />}

        <form onSubmit={handleSubmit} noValidate>
          <InputField
            label="Full Name"
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.fullName ? errors.fullName : ''}
            placeholder="Enter your full name"
            required
          />

          <InputField
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.email ? errors.email : ''}
            placeholder="Enter your email address"
            required
          />

          <PasswordInput
            label="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.password ? errors.password : ''}
            placeholder="Enter a strong password"
            required
          />

          <InputField
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.confirmPassword ? errors.confirmPassword : ''}
            placeholder="Confirm your password"
            required
          />

          <div className="form-actions">
            <SubmitButton
              isLoading={isSubmitting}
              disabled={Object.keys(errors).length > 0 && Object.keys(touched).length > 0}
              text="Submit"
            />
            <button
              type="button"
              className="reset-button"
              onClick={handleReset}
              disabled={isSubmitting}
            >
              Reset
            </button>
          </div>
        </form>

        <div className="form-info">
          <p className="info-label">ℹ️ Form Data (Saved to Local Storage)</p>
          <pre className="info-content">{JSON.stringify(formData, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
};

export default ValidationForm;
