import { COUNTRY_CODES } from "../content/countryCodes.ts";

const LIMITS = { name: 100, email: 200, subject: 200, message: 5000 };

/** Checks a submitted contact form. Returns the sheet row, or null if any field is invalid. */
export function parseContact(input: unknown) {
  if (typeof input !== "object" || input === null) return null;
  const field = (key: string) => {
    const value = (input as Record<string, unknown>)[key];
    return typeof value === "string" ? value.trim() : "";
  };

  const row = { name: field("name"), email: field("email"), subject: field("subject"), message: field("message") };
  for (const key of Object.keys(LIMITS) as (keyof typeof LIMITS)[]) {
    if (!row[key] || row[key].length > LIMITS[key]) return null;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email)) return null;

  const number = field("phone");
  if (!number) return { ...row, phone: "" };
  const code = field("countryCode");
  const digits = number.replace(/\D/g, "").length;
  if (!/^[\d\s().-]+$/.test(number) || digits < 4 || digits > 15) return null;
  if (!COUNTRY_CODES.some(([, c]) => c === code)) return null;
  return { ...row, phone: `${code} ${number}` };
}
