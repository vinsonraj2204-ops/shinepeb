// Mirrors the server rules in server/src/schemas.js. The server remains the authority.
export function validateContact(v) {
  const errors = {};
  if (v.name.trim().length < 2) errors.name = 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) errors.email = 'Enter a valid email address.';
  const phone = v.phone.trim();
  if (phone && (!/^\+?[0-9\s().-]+$/.test(phone) || phone.replace(/\D/g, '').length < 7 || phone.replace(/\D/g, '').length > 15)) {
    errors.phone = 'Enter a valid phone number, or leave it empty.';
  }
  if (!v.service) errors.service = 'Choose a service.';
  if (v.message.trim().length < 20) errors.message = 'Tell us a little more (at least 20 characters).';
  return errors;
}
