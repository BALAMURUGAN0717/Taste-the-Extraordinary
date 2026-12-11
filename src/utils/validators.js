// Reusable form validators for Ember & Saffron

export function isValidEmail(email) {
  if (!email) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function isValidPhone(phone) {
  if (!phone) return false;
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 13;
}

export function isValidPincode(pincode) {
  if (!pincode) return false;
  return /^\d{5,6}$/.test(pincode.trim());
}

export function validateRegistration(data) {
  const errors = {};
  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Full name must be at least 2 characters.';
  }
  if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!isValidPhone(data.mobile)) {
    errors.mobile = 'Please enter a valid 10-digit mobile number.';
  }
  if (!data.password || data.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  return errors;
}

export function validateCheckoutAddress(data) {
  const errors = {};
  if (!data.name || !data.name.trim()) errors.name = 'Recipient full name is required.';
  if (!isValidPhone(data.mobile)) errors.mobile = 'Valid 10-digit contact number is required.';
  if (!isValidEmail(data.email)) errors.email = 'Valid email address is required.';
  if (!data.address || data.address.trim().length < 8) errors.address = 'Please enter complete street / flat details.';
  if (!data.city || !data.city.trim()) errors.city = 'City is required.';
  if (!isValidPincode(data.pincode)) errors.pincode = 'Valid 5 or 6 digit pincode is required.';
  return errors;
}
