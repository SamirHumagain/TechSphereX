const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARS_REGEX = /^[+\d\s()-]+$/;
const DIGITS_ONLY_REGEX = /^\d+$/;

const DEFAULT_FIELD_LABELS = {
  name: "Full Name",
  full_name: "Full Name",
  email: "Email Address",
  phone: "Phone Number",
  mobile_number: "Mobile Number",
  education: "Education",
  background: "Current Background / Education",
  message: "Message",
  skills_and_interest: "Skills & Why You're Interested",
};

function getFieldLabel(fieldName, customLabel) {
  if (customLabel) return customLabel;
  if (DEFAULT_FIELD_LABELS[fieldName]) return DEFAULT_FIELD_LABELS[fieldName];
  if (!fieldName) return "This field";

  return fieldName
    .replace(/([A-Z])/g, " $1")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .trim();
}

function normalizeValue(value) {
  return String(value ?? "").trim();
}

/**
 * Validate that a field has a non-empty value.
 * @param {unknown} value
 * @param {string} [label]
 * @returns {string}
 */
export function validateRequired(value, label = "This field") {
  if (!normalizeValue(value)) {
    return `${label} is required.`;
  }
  return "";
}

/**
 * Validate email format when a value is present.
 * @param {unknown} value
 * @param {string} [label]
 * @returns {string}
 */
export function validateEmail(value, label = "Email Address") {
  const trimmed = normalizeValue(value);
  if (!trimmed) return "";

  if (!EMAIL_REGEX.test(trimmed)) {
    return `Please enter a valid ${label.toLowerCase()}.`;
  }
  return "";
}

/**
 * Validate phone/mobile number format (7–15 digits) when a value is present.
 * @param {unknown} value
 * @param {string} [label]
 * @returns {string}
 */
export function validatePhone(
  value,
  label = "Phone Number",
  digitsOnly = false
) {
  const trimmed = normalizeValue(value);
  if (!trimmed) return "";

  if (digitsOnly && !DIGITS_ONLY_REGEX.test(trimmed)) {
    return `${label} must contain only digits.`;
  }

  const digitCount = trimmed.replace(/\D/g, "").length;
  if (!PHONE_CHARS_REGEX.test(trimmed) || digitCount < 7 || digitCount > 15) {
    return `Please enter a valid ${label.toLowerCase()} (7–15 digits).`;
  }
  return "";
}

/**
 * Validate minimum trimmed character length when a value is present.
 * @param {unknown} value
 * @param {number} minLength
 * @param {string} [label]
 * @returns {string}
 */
export function validateMinLength(value, minLength, label = "This field") {
  const trimmed = normalizeValue(value);
  if (!trimmed) return "";

  if (trimmed.length < minLength) {
    return `${label} must be at least ${minLength} characters.`;
  }
  return "";
}

/**
 * Validate a single field value against its rule configuration.
 * @param {unknown} value
 * @param {object} [rules]
 * @param {string} [fieldName]
 * @returns {string}
 */
export function validateField(value, rules = {}, fieldName = "") {
  const label = getFieldLabel(fieldName, rules.label);

  if (rules.required) {
    const requiredError = validateRequired(value, label);
    if (requiredError) return requiredError;
  }

  if (typeof rules.minLength === "number" && rules.minLength > 0) {
    const minLengthError = validateMinLength(value, rules.minLength, label);
    if (minLengthError) return minLengthError;
  }

  if (rules.email) {
    const emailError = validateEmail(value, label);
    if (emailError) return emailError;
  }

  if (rules.phone) {
    const phoneError = validatePhone(value, label, Boolean(rules.digitsOnly));
    if (phoneError) return phoneError;
  }

  return "";
}

/**
 * Validate an entire form object against a rules map.
 * @param {Record<string, unknown>} formData
 * @param {Record<string, object>} validationRules
 * @returns {Record<string, string>}
 */
export function validateForm(formData = {}, validationRules = {}) {
  const errors = {};

  for (const [fieldName, rules] of Object.entries(validationRules)) {
    const error = validateField(formData[fieldName], rules, fieldName);
    if (error) {
      errors[fieldName] = error;
    }
  }

  return errors;
}
