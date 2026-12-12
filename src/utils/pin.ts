export const PIN_LENGTH = 4;

/** Rejects PINs that are easy to guess (1234, 0000, 1111, 4321...). Returns an error or null. */
export function validatePinStrength(pin: string): string | null {
  if (/^(\d)\1+$/.test(pin)) return "Avoid repeating the same digit";
  const digits = pin.split("").map(Number);
  const ascending = digits.every((d, i) => i === 0 || d === digits[i - 1]! + 1);
  const descending = digits.every((d, i) => i === 0 || d === digits[i - 1]! - 1);
  if (ascending || descending) return "Avoid number sequences like 1234";
  return null;
}
