// Email validation pattern
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validation rules and messages
export const VALIDATION_RULES = {
  fullName: {
    required: 'Full name is required',
    minLength: 'Full name must be at least 2 characters long',
    pattern: 'Full name can only contain letters and spaces',
  },
  email: {
    required: 'Email is required',
    invalid: 'Please enter a valid email address',
  },
  password: {
    required: 'Password is required',
    minLength: 'Password must be at least 8 characters long',
    pattern: 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
  },
  confirmPassword: {
    required: 'Please confirm your password',
    match: 'Passwords do not match',
  },
};

// Validate full name
const validateFullName = (fullName) => {
  if (!fullName || fullName.trim() === '') {
    return VALIDATION_RULES.fullName.required;
  }
  if (fullName.trim().length < 2) {
    return VALIDATION_RULES.fullName.minLength;
  }
  if (!/^[a-zA-Z\s]+$/.test(fullName)) {
    return VALIDATION_RULES.fullName.pattern;
  }
  return '';
};

// Validate email
const validateEmail = (email) => {
  if (!email || email.trim() === '') {
    return VALIDATION_RULES.email.required;
  }
  if (!EMAIL_REGEX.test(email)) {
    return VALIDATION_RULES.email.invalid;
  }
  return '';
};

// Validate password strength
const validatePassword = (password) => {
  if (!password) {
    return VALIDATION_RULES.password.required;
  }
  if (password.length < 8) {
    return VALIDATION_RULES.password.minLength;
  }
  // Check for uppercase, lowercase, number, and special character
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);

  if (!hasUpperCase || !hasLowerCase || !hasNumber || !hasSpecialChar) {
    return VALIDATION_RULES.password.pattern;
  }
  return '';
};

// Validate confirm password
const validateConfirmPassword = (confirmPassword, password) => {
  if (!confirmPassword) {
    return VALIDATION_RULES.confirmPassword.required;
  }
  if (confirmPassword !== password) {
    return VALIDATION_RULES.confirmPassword.match;
  }
  return '';
};

// Validate individual field
export const validateField = (fieldName, value, formData) => {
  switch (fieldName) {
    case 'fullName':
      return validateFullName(value);
    case 'email':
      return validateEmail(value);
    case 'password':
      return validatePassword(value);
    case 'confirmPassword':
      return validateConfirmPassword(value, formData.password);
    default:
      return '';
  }
};

// Validate entire form
export const validateForm = (formData) => {
  const newErrors = {};

  const fullNameError = validateFullName(formData.fullName);
  if (fullNameError) newErrors.fullName = fullNameError;

  const emailError = validateEmail(formData.email);
  if (emailError) newErrors.email = emailError;

  const passwordError = validatePassword(formData.password);
  if (passwordError) newErrors.password = passwordError;

  const confirmPasswordError = validateConfirmPassword(
    formData.confirmPassword,
    formData.password
  );
  if (confirmPasswordError) newErrors.confirmPassword = confirmPasswordError;

  return newErrors;
};

// Calculate password strength
export const calculatePasswordStrength = (password) => {
  let score = 0;
  let strength = 'weak';
  let message = 'Weak';
  let color = 'red';

  if (!password) {
    return { strength: 'none', score: 0, message: 'None', color: 'gray' };
  }

  // Length check
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;

  // Character variety checks
  if (/[a-z]/.test(password)) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) score++;

  if (score >= 5) {
    strength = 'strong';
    message = 'Strong';
    color = 'green';
  } else if (score >= 3) {
    strength = 'medium';
    message = 'Medium';
    color = 'orange';
  }

  return { strength, score: Math.min(score, 5), message, color };
};
