export type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
  company: string;
};

export type ContactFieldErrors = Partial<Record<keyof ContactFormData, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  subject: { min: 3, max: 150 },
  message: { min: 10, max: 5000 },
  company: { max: 150 },
} as const;

// Shared between the client form and the API route — the client uses this
// for immediate feedback, the server re-runs it as the source of truth.
export function validateContactForm(data: ContactFormData): ContactFieldErrors {
  const errors: ContactFieldErrors = {};

  const name = data.name.trim();
  if (!name) errors.name = "Name is required.";
  else if (name.length < LIMITS.name.min) errors.name = "Name is too short.";
  else if (name.length > LIMITS.name.max) errors.name = "Name is too long.";

  const email = data.email.trim();
  if (!email) errors.email = "Email is required.";
  else if (email.length > LIMITS.email.max) errors.email = "Email is too long.";
  else if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";

  const subject = data.subject.trim();
  if (!subject) errors.subject = "Subject is required.";
  else if (subject.length < LIMITS.subject.min) errors.subject = "Subject is too short.";
  else if (subject.length > LIMITS.subject.max) errors.subject = "Subject is too long.";

  const message = data.message.trim();
  if (!message) errors.message = "Message is required.";
  else if (message.length < LIMITS.message.min) errors.message = "Message is too short.";
  else if (message.length > LIMITS.message.max) errors.message = "Message is too long.";

  const company = data.company.trim();
  if (company.length > LIMITS.company.max) errors.company = "That's too long.";

  return errors;
}

export function hasErrors(errors: ContactFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}
