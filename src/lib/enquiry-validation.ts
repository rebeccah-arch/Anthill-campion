export interface EnquiryFormValues {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  serviceType: string;
  preferredDate: string;
  participants: string;
  location: string;
  requirements: string;
  consent: boolean;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEnquiryForm(values: EnquiryFormValues): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }
  if (!values.organization.trim()) {
    errors.organization = "Please enter your company or organization.";
  }
  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid work email address.";
  }
  if (!values.phone.trim() || values.phone.replace(/\D/g, "").length < 9) {
    errors.phone = "Please enter a valid phone or WhatsApp number.";
  }
  if (!values.serviceType.trim()) {
    errors.serviceType = "Please select a service.";
  }
  if (values.participants.trim()) {
    const count = Number(values.participants);
    if (!Number.isInteger(count) || count < 1 || count > 5000) {
      errors.participants = "Enter a valid number of participants (1–5,000).";
    }
  }
  if (!values.consent) {
    errors.consent = "Please confirm consent so our team can respond to your enquiry.";
  }

  return errors;
}