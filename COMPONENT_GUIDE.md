# 📦 Component Usage Guide

This guide shows how to use each component in your project.

## Components Overview

All components are designed to be **reusable** and **modular**. They follow the principle of **separation of concerns**.

---

## 1. InputField Component

### Purpose
A reusable text input field component for any type of text input.

### Location
`src/components/InputField.jsx`

### Props
```jsx
{
  label: string,           // Label displayed above input
  type: string,            // Input type (text, email, etc.)
  name: string,            // Input name attribute
  value: string,           // Current input value
  onChange: function,      // onChange event handler
  onBlur: function,        // onBlur event handler
  error: string,           // Error message to display (empty if no error)
  placeholder: string,     // Placeholder text
  required: boolean        // Shows asterisk if required
}
```

### Usage Example
```jsx
<InputField
  label="Full Name"
  type="text"
  name="fullName"
  value={formData.fullName}
  onChange={handleChange}
  onBlur={handleBlur}
  error={errors.fullName}
  placeholder="Enter your full name"
  required={true}
/>
```

### Features
- ✅ Auto-styling when error exists
- ✅ ARIA attributes for accessibility
- ✅ Focus states for better UX
- ✅ Smooth transitions

---

## 2. PasswordInput Component

### Purpose
A password input field with visibility toggle and strength indicator.

### Location
`src/components/PasswordInput.jsx`

### Props
```jsx
{
  label: string,           // Label displayed above input
  name: string,            // Input name attribute
  value: string,           // Current password value
  onChange: function,      // onChange event handler
  onBlur: function,        // onBlur event handler
  error: string,           // Error message to display
  placeholder: string,     // Placeholder text
  required: boolean        // Shows asterisk if required
}
```

### Usage Example
```jsx
<PasswordInput
  label="Password"
  name="password"
  value={formData.password}
  onChange={handleChange}
  onBlur={handleBlur}
  error={errors.password}
  placeholder="Enter a strong password"
  required={true}
/>
```

### Features
- ✅ Password visibility toggle (👁️/🙈)
- ✅ Real-time strength indicator (below input)
- ✅ Visual error styling
- ✅ Accessible button for toggle

### Sub-Components Used
- PasswordStrengthIndicator (included)
- ErrorMessage (included)

---

## 3. PasswordStrengthIndicator Component

### Purpose
Shows real-time visual feedback of password strength.

### Location
`src/components/PasswordStrengthIndicator.jsx`

### Props
```jsx
{
  password: string         // Current password value
}
```

### Usage Example
```jsx
<PasswordStrengthIndicator password={formData.password} />
```

### Features
- ✅ 5-bar visual indicator
- ✅ Color-coded feedback (Red/Orange/Green)
- ✅ Strength text label
- ✅ Handles empty password gracefully

### Strength Levels
```
Weak    → Red     (Score 0-1)
Medium  → Orange  (Score 2-3)
Strong  → Green   (Score 4-5)
```

---

## 4. ErrorMessage Component

### Purpose
Displays validation error messages with styling.

### Location
`src/components/ErrorMessage.jsx`

### Props
```jsx
{
  message: string,         // Error message text
  id: string              // Element ID for accessibility
}
```

### Usage Example
```jsx
{error && <ErrorMessage id="email-error" message={error} />}
```

### Features
- ✅ Animated appearance (slide down)
- ✅ Icon indicator (⚠️)
- ✅ Consistent styling
- ✅ Returns null if no message

### Internal Usage
Used inside InputField, PasswordInput components.

---

## 5. SuccessMessage Component

### Purpose
Displays success confirmation after form submission.

### Location
`src/components/SuccessMessage.jsx`

### Props
```jsx
{
  message: string         // Success message text
}
```

### Usage Example
```jsx
{successMessage && <SuccessMessage message={successMessage} />}
```

### Features
- ✅ Green styling for success
- ✅ Success checkmark (✓)
- ✅ Animated appearance
- ✅ Returns null if no message

---

## 6. SubmitButton Component

### Purpose
Submit button with loading state feedback.

### Location
`src/components/SubmitButton.jsx`

### Props
```jsx
{
  isLoading: boolean,      // Loading state (shows spinner)
  disabled: boolean,       // Whether button is disabled
  text: string            // Button text (default: "Submit")
}
```

### Usage Example
```jsx
<SubmitButton
  isLoading={isSubmitting}
  disabled={Object.keys(errors).length > 0}
  text="Register"
/>
```

### Features
- ✅ Spinner animation when loading
- ✅ Disabled state handling
- ✅ Accessibility support (aria-busy)
- ✅ Visual feedback on hover/click

---

## 7. ValidationForm Component

### Purpose
Main form container managing all validation logic and state.

### Location
`src/components/ValidationForm.jsx`

### Features
```jsx
- Form state management (formData, errors, touched)
- Event handling (onChange, onBlur, onSubmit)
- Real-time validation
- LocalStorage integration
- Success message display
- Form reset functionality
- Local storage persistence display
```

### State Structure
```javascript
{
  formData: {
    fullName: string,
    email: string,
    password: string,
    confirmPassword: string
  },
  errors: {
    fullName: string,
    email: string,
    password: string,
    confirmPassword: string
  },
  touched: {
    fullName: boolean,
    email: boolean,
    password: boolean,
    confirmPassword: boolean
  },
  isSubmitting: boolean,
  successMessage: string
}
```

---

## 8. Validation Utilities

### Location
`src/utils/validationUtils.js`

### Exported Functions

#### validateField(fieldName, value, formData)
Validates a single field.

```javascript
const error = validateField('email', 'test@example.com', formData);
// Returns: '' (no error) or error message
```

#### validateForm(formData)
Validates entire form.

```javascript
const errors = validateForm(formData);
// Returns: { fieldName: errorMessage, ... }
```

#### calculatePasswordStrength(password)
Calculates password strength.

```javascript
const { strength, score, message, color } = calculatePasswordStrength('SecurePass123!');
// strength: 'strong'
// score: 5
// message: 'Strong'
// color: 'green'
```

---

## 🔄 Component Data Flow

```
ValidationForm (Container)
│
├─── InputField (Full Name)
│    └── ErrorMessage
│
├─── InputField (Email)
│    └── ErrorMessage
│
├─── PasswordInput (Password)
│    ├── PasswordStrengthIndicator
│    └── ErrorMessage
│
├─── InputField (Confirm Password)
│    └── ErrorMessage
│
├─── SubmitButton
│
├─── SuccessMessage
│
└─── Form Info (LocalStorage Display)
```

---

## 🎨 Styling Approach

Each component has its own CSS file for **modularity**:

```
CSS Files (src/styles/)
├── InputField.css
├── PasswordInput.css
├── PasswordStrengthIndicator.css
├── ErrorMessage.css
├── SuccessMessage.css
├── SubmitButton.css
└── ValidationForm.css

Global Styles (src/)
└── index.css
```

### CSS Naming Convention
Uses **BEM-like naming** for clarity:
```css
.input-field-container { }
.input-label { }
.input-field { }
.input-field.input-error { }
```

---

## 🔧 How to Reuse Components

### Example 1: Add a Phone Field
```jsx
<InputField
  label="Phone Number"
  type="tel"
  name="phone"
  value={formData.phone}
  onChange={handleChange}
  onBlur={handleBlur}
  error={touched.phone ? errors.phone : ''}
  placeholder="(123) 456-7890"
  required
/>
```

### Example 2: Add a Confirm Email Field
```jsx
<InputField
  label="Confirm Email"
  type="email"
  name="confirmEmail"
  value={formData.confirmEmail}
  onChange={handleChange}
  onBlur={handleBlur}
  error={touched.confirmEmail ? errors.confirmEmail : ''}
  placeholder="Confirm your email"
  required
/>
```

### Example 3: Custom Button Text
```jsx
<SubmitButton
  isLoading={isSubmitting}
  disabled={formHasErrors}
  text="Create Account"
/>
```

---

## 📋 Component Checklist

When creating a new form field:

- [ ] Create validation rule in `validationUtils.js`
- [ ] Create component (or reuse InputField)
- [ ] Create associated CSS file
- [ ] Import component in ValidationForm
- [ ] Add to formData state
- [ ] Add to errors object
- [ ] Add to touched object
- [ ] Implement handleChange for field
- [ ] Implement handleBlur for field
- [ ] Test validation with invalid inputs
- [ ] Test localStorage persistence
- [ ] Test form submission

---

## 🎯 Best Practices

1. **Keep Components Small** - Each component has one responsibility
2. **Props Documentation** - Comments explain expected props
3. **Error Handling** - Always check for null/undefined
4. **Accessibility** - Use ARIA labels and semantic HTML
5. **Styling** - Each component has its own CSS file
6. **Reusability** - Components accept flexible props
7. **State Management** - Parent component manages state
8. **Event Handling** - Parent passes event handlers as props

---

## 🚀 Performance Tips

1. **Avoid Inline Functions** - Use useCallback for event handlers if needed
2. **Memoization** - Consider React.memo for child components if form gets large
3. **Lazy Loading** - Import components at the top to enable tree-shaking
4. **Event Delegation** - Form handles all events at the top level

---

## 🐛 Debugging Tips

1. **Check Console** - Look for React warnings and errors
2. **React DevTools** - Inspect component props and state
3. **LocalStorage** - Open DevTools Storage tab to inspect saved data
4. **Network Tab** - If adding API calls, monitor requests
5. **Performance Tab** - Profile component renders if needed

---

## 📚 Related Files

- **PROJECT_DOCUMENTATION.md** - Comprehensive documentation
- **QUICK_START.md** - Getting started guide
- **src/utils/validationUtils.js** - All validation logic

---

**Happy Component Building! 🎉**
