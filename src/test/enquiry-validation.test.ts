import { describe, expect, it } from "vitest";
import { validateEnquiryForm, type EnquiryFormValues } from "@/lib/enquiry-validation";

const VALID_ENQUIRY: EnquiryFormValues = {
  fullName: "Wanjiku Kamau",
  organization: "Savannah Holdings Ltd.",
  email: "wanjiku@savannah.co.ke",
  phone: "0721230410",
  serviceType: "Corporate Team Building",
  preferredDate: "2026-12-20",
  participants: "45",
  location: "Nairobi, Kenya",
  requirements: "Full-day outdoor leadership retreat",
  consent: true,
};

describe("validateEnquiryForm", () => {
  it("accepts a complete valid consultation enquiry", () => {
    expect(validateEnquiryForm(VALID_ENQUIRY)).toEqual({});
  });

  it("flags missing required fields and unchecked consent", () => {
    const errors = validateEnquiryForm({
      ...VALID_ENQUIRY,
      fullName: "",
      organization: "",
      email: "not-an-email",
      phone: "123",
      consent: false,
    });
    expect(errors.fullName).toBeDefined();
    expect(errors.organization).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.phone).toBeDefined();
    expect(errors.consent).toBeDefined();
  });

  it("rejects negative or non-integer participant counts", () => {
    expect(validateEnquiryForm({ ...VALID_ENQUIRY, participants: "-5" }).participants).toBeDefined();
    expect(validateEnquiryForm({ ...VALID_ENQUIRY, participants: "12.5" }).participants).toBeDefined();
    expect(validateEnquiryForm({ ...VALID_ENQUIRY, participants: "0" }).participants).toBeDefined();
  });
});