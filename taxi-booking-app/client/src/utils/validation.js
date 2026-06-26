export const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const validatePhone = (phone) => {
  return /^[+]?[\d\s()-]{7,15}$/.test(phone);
};

export const validatePassword = (password) => {
  if (password.length < 6) return "Password must be at least 6 characters";
  return "";
};

export const validateRequired = (value, fieldName) => {
  if (!value || !value.trim()) return `${fieldName} is required`;
  return "";
};

export const validateBookingForm = (formData) => {
  const errors = {};
  if (!formData.pickup?.trim()) errors.pickup = "Pickup location is required";
  if (!formData.dropoff?.trim()) errors.dropoff = "Drop-off location is required";
  if (formData.pickup?.trim() && formData.pickup.trim() === formData.dropoff?.trim()) {
    errors.dropoff = "Drop-off must be different from pickup";
  }
  return errors;
};

export const validateLoginForm = (formData) => {
  const errors = {};
  if (!formData.email?.trim()) errors.email = "Email is required";
  else if (!validateEmail(formData.email)) errors.email = "Invalid email format";
  if (!formData.password) errors.password = "Password is required";
  return errors;
};

export const validateRegisterForm = (formData) => {
  const errors = {};
  if (!formData.name?.trim()) errors.name = "Name is required";
  if (!formData.email?.trim()) errors.email = "Email is required";
  else if (!validateEmail(formData.email)) errors.email = "Invalid email format";
  if (!formData.phone?.trim()) errors.phone = "Phone number is required";
  else if (!validatePhone(formData.phone)) errors.phone = "Invalid phone format";
  if (!formData.password) errors.password = "Password is required";
  else {
    const pwError = validatePassword(formData.password);
    if (pwError) errors.password = pwError;
  }
  if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }
  return errors;
};
