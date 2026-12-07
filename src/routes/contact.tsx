import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, MessageCircle, ExternalLink, CheckCircle2, Star } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { CONTACT_INFO } from "@/data/site-data";
import {
  validateEnquiryForm,
  type EnquiryErrors,
  type EnquiryFormValues,
} from "@/lib/enquiry-validation";

const SERVICE_OPTIONS = [
  "Corporate Team Building",
  "Leadership Coaching & ACT",
  "Employee Engagement & Culture Change",
  "Staff Retreat & Strategy Facilitation",
  "Customer Care / Sales Force Training",
  "Youth & Learning Institutions Program",
  "Motivational & Inspirational Talk",
] as const;

const INITIAL_VALUES: EnquiryFormValues = {
  fullName: "",
  organization: "",
  email: "",
  phone: "",
  serviceType: SERVICE_OPTIONS[0],
  preferredDate: "",
  participants: "",
  location: "Nairobi, Kenya",
  requirements: "",
  consent: false,
};

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Anthill Champions | Nairobi, Kenya" },
      {
        name: "description",
        content:
          "Request a proposal or book a consultation with Anthill Champions in Nairobi, Kenya. Call or WhatsApp 0721 230 410.",
      },
      { property: "og:title", content: "Contact Anthill Champions | Nairobi, Kenya" },
      {
        property: "og:description",
        content:
          "Plan your corporate team-building experience, leadership coaching, or staff retreat with Anthill Champions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [values, setValues] = useState<EnquiryFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submitted, setSubmitted] = useState<EnquiryFormValues | null>(null);

  function updateField<K extends keyof EnquiryFormValues>(key: K, value: EnquiryFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateEnquiryForm(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      toast.error("Please review the highlighted fields before submitting.");
      return;
    }
    setSubmitted(values);
    toast.success("Consultation enquiry prepared! You can also send it directly on WhatsApp.");
  }

  function buildWhatsAppSummary(data: EnquiryFormValues) {
    const lines = [
      `Hello Anthill Champions, I'd like to request a proposal:`,
      `Name: ${data.fullName}`,
      `Organization: ${data.organization}`,
      `Service: ${data.serviceType}`,
      data.preferredDate ? `Preferred Date: ${data.preferredDate}` : null,
      data.participants ? `Participants: ${data.participants}` : null,
      data.location ? `Location: ${data.location}` : null,
      `Email: ${data.email} | Phone: ${data.phone}`,
      data.requirements ? `Notes: ${data.requirements}` : null,
    ].filter(Boolean);
    return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  return (
    <div>
      <section className="bg-forest-deep py-20 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            
            <h1 className="font-display text-4xl font-extrabold sm:text-5xl">
              Request a Proposal or Book a Consultation.
            </h1>
            <p className="text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
              Tell us about your team, goals, and preferred dates. Our consultants in Nairobi will respond with a tailored plan.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div>
            {submitted ? (
              <div className="rounded-2xl border border-border bg-cream p-8">
                <CheckCircle2 className="h-10 w-10 text-primary" aria-hidden="true" />
                <h2 className="mt-4 font-display text-2xl font-extrabold text-primary">
                  Thank you, {submitted.fullName}!
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Your consultation request for <strong>{submitted.serviceType}</strong> ({submitted.organization}) is ready. For the fastest response from our Nairobi team, send your summary directly via WhatsApp or call us on{" "}
                  <strong>{CONTACT_INFO.phoneLocal}</strong>.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild variant="whatsapp" size="lg">
                    <a href={buildWhatsAppSummary(submitted)} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send Enquiry via WhatsApp
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => {
                      setSubmitted(null);
                      setValues(INITIAL_VALUES);
                    }}
                  >
                    Submit Another Enquiry
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6 rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8"
              >
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-primary">
                    Plan Your Team Experience
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Complete the details below and our facilitators will reach out promptly.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="fullName">Full name *</Label>
                    <Input
                      id="fullName"
                      value={values.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      placeholder="e.g. Wanjiku Kamau"
                      aria-invalid={Boolean(errors.fullName)}
                    />
                    {errors.fullName && <p className="text-xs text-destructive">{errors.fullName}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="organization">Company / Organization *</Label>
                    <Input
                      id="organization"
                      value={values.organization}
                      onChange={(e) => updateField("organization", e.target.value)}
                      placeholder="e.g. Savannah Holdings Ltd."
                      aria-invalid={Boolean(errors.organization)}
                    />
                    {errors.organization && (
                      <p className="text-xs text-destructive">{errors.organization}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="email">Work email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={values.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      placeholder="you@organization.co.ke"
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="phone">Phone / WhatsApp number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      placeholder="+254 7XX XXX XXX"
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="serviceType">Type of service *</Label>
                    <select
                      id="serviceType"
                      value={values.serviceType}
                      onChange={(e) => updateField("serviceType", e.target.value)}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="preferredDate">Preferred date</Label>
                    <Input
                      id="preferredDate"
                      type="date"
                      value={values.preferredDate}
                      onChange={(e) => updateField("preferredDate", e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="participants">Number of participants</Label>
                    <Input
                      id="participants"
                      type="number"
                      min={1}
                      max={5000}
                      value={values.participants}
                      onChange={(e) => updateField("participants", e.target.value)}
                      placeholder="e.g. 45"
                      aria-invalid={Boolean(errors.participants)}
                    />
                    {errors.participants && (
                      <p className="text-xs text-destructive">{errors.participants}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="location">Preferred location</Label>
                    <Input
                      id="location"
                      value={values.location}
                      onChange={(e) => updateField("location", e.target.value)}
                      placeholder="Nairobi, Naivasha, Mombasa..."
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="requirements">Additional requirements or goals</Label>
                  <Textarea
                    id="requirements"
                    rows={4}
                    value={values.requirements}
                    onChange={(e) => updateField("requirements", e.target.value)}
                    placeholder="Share your team's objectives, challenges, or preferred venue..."
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="consent"
                      checked={values.consent}
                      onCheckedChange={(checked) => updateField("consent", checked === true)}
                      className="mt-0.5"
                    />
                    <Label htmlFor="consent" className="text-xs leading-relaxed font-normal text-muted-foreground">
                      I agree that Anthill Champions Ltd. may use these details to respond to my consultation or proposal enquiry.
                    </Label>
                  </div>
                  {errors.consent && <p className="text-xs text-destructive">{errors.consent}</p>}
                </div>

                <Button type="submit" variant="gold" size="xl" className="w-full sm:w-auto">
                  Request a Proposal
                </Button>
              </form>
            )}
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-border bg-cream p-6 space-y-5">
              <h2 className="font-display text-xl font-extrabold text-primary">Direct Contact</h2>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-foreground">Telephone &amp; WhatsApp</div>
                    <a href={CONTACT_INFO.phoneHref} className="text-muted-foreground hover:text-primary">
                      {CONTACT_INFO.phoneDisplay} ({CONTACT_INFO.phoneLocal})
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-foreground">Email</div>
                    <a href={`mailto:${CONTACT_INFO.email}`} className="text-muted-foreground hover:text-primary">
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-foreground">Location</div>
                    <p className="text-muted-foreground">{CONTACT_INFO.address}</p>
                  </div>
                </li>
              </ul>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <Button asChild variant="whatsapp" size="default">
                  <a
                    href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                </Button>
                <Button asChild variant="outline" size="default">
                  <a href={CONTACT_INFO.googleProfileUrl} target="_blank" rel="noopener noreferrer">
                    <Star className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                    Google Profile &amp; Reviews
                  </a>
                </Button>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              <iframe
                title="Anthill Champions Nairobi, Kenya map"
                src="https://www.google.com/maps?q=Nairobi,+Kenya&output=embed"
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex items-center justify-between px-4 py-3 text-xs">
                <span className="font-medium text-foreground">Nairobi, Kenya · Serving East Africa</span>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Nairobi,+Kenya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                >
                  Get Directions
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}