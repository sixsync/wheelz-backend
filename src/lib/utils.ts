/** Format integer GYD cents → "G$1,250" */
export function formatGYD(amount: number): string {
  return `G$${amount.toLocaleString("en-GY")}`;
}

/** Validate Guyanese E.164 phone: +592 followed by exactly 7 digits */
export function isGuyanesePhone(phone: string): boolean {
  return /^\+592\d{7}$/.test(phone);
}

/** Get initials from a full name */
export function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

/** Success response shape */
export function ok<T>(data: T) {
  return { ok: true as const, data };
}

/** Error response shape */
export function err(error: string, status = 400) {
  return { ok: false as const, error, status };
}
