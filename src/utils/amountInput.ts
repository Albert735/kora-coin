/**
 * Builds an amount string from number pad presses.
 * Keeps at most one ".", limits decimals, and avoids leading zeros ("007" → "7").
 */
export function applyAmountKey(current: string, key: string, maxDecimals: number, maxLength = 12) {
  if (key === "back") return current.slice(0, -1);

  if (key === ".") {
    if (maxDecimals === 0 || current.includes(".")) return current;
    return current === "" ? "0." : current + ".";
  }

  const [, decimals = ""] = current.split(".");
  if (current.includes(".") && decimals.length >= maxDecimals) return current;
  if (current.length >= maxLength) return current;
  if (current === "0") return key;
  return current + key;
}

/** "12.50" → 12.5; "" or "." → 0 */
export function parseAmount(value: string) {
  const n = Number.parseFloat(value);
  return Number.isFinite(n) ? n : 0;
}

/** Adds thousands separators while keeping what was typed: "12500.5" → "12,500.5" */
export function formatTypedAmount(value: string) {
  if (value === "") return "0";
  const [whole = "0", decimals] = value.split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return decimals === undefined ? grouped : `${grouped}.${decimals}`;
}
