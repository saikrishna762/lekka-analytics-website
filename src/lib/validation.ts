export interface EnquiryPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  businessType?: string;
  serviceInterest?: string;
  requirements: string;
  source: "contact_form" | "ai_assistant";
}

export interface ValidationErrors {
  name?: string;
  email?: string;
  phone?: string;
  requirements?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{7,25}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function validateEnquiryPayload(
  payload: Partial<EnquiryPayload>
): ValidationErrors {
  const errors: ValidationErrors = {};

  const name = (payload.name ?? "").trim();
  const email = (payload.email ?? "").trim();
  const phone = (payload.phone ?? "").trim();
  const requirements = (payload.requirements ?? "").trim();

  if (name.length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  } else if (name.length > 120) {
    errors.name = "Name must be under 120 characters.";
  }

  if (!email) {
    errors.email = "Please enter your work or contact email.";
  } else if (!isValidEmail(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (phone && !PHONE_REGEX.test(phone)) {
    errors.phone = "Please enter a valid contact number (or leave it blank).";
  }

  if (requirements.length < 15) {
    errors.requirements =
      "Please describe your data or AI requirements (at least 15 characters).";
  } else if (requirements.length > 4000) {
    errors.requirements = "Requirements summary must be under 4,000 characters.";
  }

  return errors;
}
