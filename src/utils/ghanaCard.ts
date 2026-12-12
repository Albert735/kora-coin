/** Ghana Card (National ID) numbers look like GHA-723456789-0: "GHA", 9 digits, 1 check digit. */

/** Formats as you type: "7234567890" → "GHA-723456789-0". */
export function formatGhanaCard(input: string) {
  const digits = input.replace(/^GHA/i, "").replace(/\D/g, "").slice(0, 10);
  if (digits.length === 0) return "";
  if (digits.length <= 9) return `GHA-${digits}`;
  return `GHA-${digits.slice(0, 9)}-${digits.slice(9)}`;
}

/** An error message for the field, or null when the number is complete. */
export function validateGhanaCard(value: string): string | null {
  return /^GHA-\d{9}-\d$/.test(value) ? null : "Enter the full number, e.g. GHA-723456789-0";
}
