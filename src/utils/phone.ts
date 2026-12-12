/** Ghana mobile numbers: +233 followed by 9 digits, starting with a network prefix. */

/** MTN, Telecel and AT prefixes (the two digits after +233 / 0). */
const MOBILE_PREFIXES = ["20", "23", "24", "25", "26", "27", "28", "50", "53", "54", "55", "56", "57", "59"];

/** Keeps only the 9 local digits: "024 123 4567" or "+233241234567" → "241234567". */
export function toLocalDigits(input: string) {
  let digits = input.replace(/\D/g, "");
  if (digits.startsWith("233")) digits = digits.slice(3);
  if (digits.startsWith("0")) digits = digits.slice(1);
  return digits.slice(0, 9);
}

/** "241234567" → "24 123 4567" (formats as you type). */
export function formatLocalPhone(localDigits: string) {
  const d = localDigits.slice(0, 9);
  if (d.length <= 2) return d;
  if (d.length <= 5) return `${d.slice(0, 2)} ${d.slice(2)}`;
  return `${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5)}`;
}

/** "241234567" → "+233 24 123 4567" */
export function formatInternationalPhone(localDigits: string) {
  return `+233 ${formatLocalPhone(localDigits)}`;
}

/** An error message for the field, or null when the number is valid. */
export function validateGhanaPhone(localDigits: string): string | null {
  if (localDigits.length < 9) return "Enter a valid 9-digit number";
  if (!MOBILE_PREFIXES.includes(localDigits.slice(0, 2))) return "That doesn't look like a Ghana mobile number";
  return null;
}

/** "205550142" → "+233 20 ••• 0142". Used to confirm a recipient without showing their full number. */
export function maskPhone(localDigits: string) {
  return `+233 ${localDigits.slice(0, 2)} ••• ${localDigits.slice(-4)}`;
}
