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
  consent: boolean;
  website: string;
  startedAt?: number;
};

export type QuoteErrors = Partial<Record<keyof QuoteInput, string>>;

const EMAIL =
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*\.[a-z]{2,}$/i;
const PHONE_CHARS = /^[+\d\s().-]+$/;

function normalizePhone(value: string): string | null {
  if (!PHONE_CHARS.test(value)) return null;
  let digits = value.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) {
    digits = digits.slice(1);
  }
  if (digits.length !== 10) return null;
  // Valid NANP area code (NXX) and central office code (NXX), where N is 2-9
  if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(digits)) return null;
  return digits;
}

function isValidIllinoisZip(zip: string): boolean {
  if (!/^\d{5}$/.test(zip)) return false;
  const num = Number(zip);
  return num >= 60001 && num <= 62999;
}

export function parseQuote(body: unknown): { data?: QuoteInput; errors: QuoteErrors } {
  const raw = body && typeof body === "object" && !Array.isArray(body) ? (body as Record<string, unknown>) : {};
  const startedAtRaw = typeof raw.startedAt === "number" && Number.isFinite(raw.startedAt) ? raw.startedAt : undefined;

  const data: QuoteInput = {
    city: String(raw.city ?? "").trim(),
    zip: String(raw.zip ?? "").trim(),
    pipeStatus: String(raw.pipeStatus ?? "").trim(),
    interest: String(raw.interest ?? "").trim(),
    name: String(raw.name ?? "").replace(/\s+/g, " ").trim(),
    email: String(raw.email ?? "").trim().toLowerCase(),
    phone: String(raw.phone ?? "").trim(),
    notes: String(raw.notes ?? "").trim(),
    consent: raw.consent === true,
    website: String(raw.website ?? "").trim(),
    startedAt: startedAtRaw,
  };

  const errors: QuoteErrors = {};
  if (!CITIES.includes(data.city as (typeof CITIES)[number])) {
    errors.city = "Choose Chicago, Aurora, or a nearby suburb.";
  }
  if (!isValidIllinoisZip(data.zip)) {
    errors.zip = "Enter a valid 5-digit Illinois ZIP code (60001–62999).";
  }
  if (!PIPE_STATUSES.includes(data.pipeStatus as (typeof PIPE_STATUSES)[number])) {
    errors.pipeStatus = "Choose the pipe status that fits.";
  }
  if (!INTERESTS.includes(data.interest as (typeof INTERESTS)[number])) {
    errors.interest = "Choose what you want help with.";
  }
  if (data.name.length < 2 || data.name.length > 80) {
    errors.name = "Enter your name (2–80 characters).";
  }
  if (!EMAIL.test(data.email) || data.email.length > 120 || data.email.includes("..")) {
    errors.email = "Enter a valid email address.";
  }
  const normalizedPhone = normalizePhone(data.phone);
  if (!normalizedPhone) {
    errors.phone = "Enter a valid 10-digit US phone number.";
  }
  if (data.notes.length > 2000) {
    errors.notes = "Keep notes under 2,000 characters.";
  }
  if (!data.consent) {
    errors.consent = "Please confirm you agree to the privacy policy and sharing disclosure.";
  }
  if (data.website !== "") {
    errors.website = "Unable to accept this request.";
  }

  if (Object.keys(errors).length > 0) return { errors };
  return {
    data: { ...data, phone: normalizedPhone! },
    errors,
  };
}
