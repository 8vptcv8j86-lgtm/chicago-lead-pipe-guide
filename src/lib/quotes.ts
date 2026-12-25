export const CITIES = ["Chicago", "Aurora", "Nearby Suburb"] as const;
export const PIPE_STATUSES = ["Confirmed Lead", "Received City Notice", "Unsure"] as const;
export const INTERESTS = [
  "Self-Pay with Permit Waiver",
  "Checking Free Program",
  "Leak or Emergency",
] as const;

export type QuoteInput = {
  city: string;
  zip: string;
  pipeStatus: string;
  interest: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  website: string;
};

export type QuoteErrors = Partial<Record<keyof QuoteInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function digits(value: string): string {
  return value.replace(/\D/g, "");
}

export function parseQuote(body: unknown): { data?: QuoteInput; errors: QuoteErrors } {
  const raw = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const data: QuoteInput = {
    city: String(raw.city ?? "").trim(),
    zip: String(raw.zip ?? "").trim(),
    pipeStatus: String(raw.pipeStatus ?? "").trim(),
    interest: String(raw.interest ?? "").trim(),
    name: String(raw.name ?? "").trim(),
    email: String(raw.email ?? "").trim().toLowerCase(),
    phone: String(raw.phone ?? "").trim(),
    notes: String(raw.notes ?? "").trim(),
    website: String(raw.website ?? "").trim(),
  };

  const errors: QuoteErrors = {};
  if (!CITIES.includes(data.city as (typeof CITIES)[number])) {
    errors.city = "Choose Chicago, Aurora, or a nearby suburb.";
  }
  if (!/^\d{5}$/.test(data.zip)) {
    errors.zip = "Enter a 5-digit ZIP code.";
  }
  if (!PIPE_STATUSES.includes(data.pipeStatus as (typeof PIPE_STATUSES)[number])) {
    errors.pipeStatus = "Choose the pipe status that fits.";
  }
  if (!INTERESTS.includes(data.interest as (typeof INTERESTS)[number])) {
    errors.interest = "Choose what you want help with.";
  }
  if (data.name.length < 2 || data.name.length > 80) {
    errors.name = "Enter your name, up to 80 characters.";
  }
  if (!EMAIL.test(data.email) || data.email.length > 120) {
    errors.email = "Enter a valid email address.";
  }
  const phoneDigits = digits(data.phone);
  if (phoneDigits.length < 10 || phoneDigits.length > 11) {
    errors.phone = "Enter a phone number with at least 10 digits.";
  }
  if (data.notes.length > 2000) {
    errors.notes = "Keep notes under 2,000 characters.";
  }
  if (data.website !== "") {
    errors.website = "Unable to accept this request.";
  }

  if (Object.keys(errors).length > 0) return { errors };
  return {
    data: { ...data, phone: phoneDigits },
    errors,
  };
}
