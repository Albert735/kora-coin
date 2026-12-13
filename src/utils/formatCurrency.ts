function formatNumber(amount: number, minDecimals: number, maxDecimals: number) {
  return amount.toLocaleString("en-US", {
    minimumFractionDigits: minDecimals,
    maximumFractionDigits: maxDecimals,
  });
}

/** formatCedis(3684) → "GH₵ 3,684.00" */
export function formatCedis(amount: number, decimals = 2) {
  return `GH₵ ${formatNumber(amount, decimals, decimals)}`;
}

/** formatAmount(245.6) → "245.60" (2 decimals by default; BTC shows up to 8) */
export function formatAmount(amount: number, maxDecimals = 2) {
  return formatNumber(amount, Math.min(2, maxDecimals), maxDecimals);
}

/** formatChange(-1.8) → "-1.8%", formatChange(0.02) → "+0.02%" */
export function formatChange(percent: number) {
  const sign = percent > 0 ? "+" : percent < 0 ? "-" : "+";
  const abs = Math.abs(percent);
  return `${sign}${abs < 0.1 && abs > 0 ? abs.toFixed(2) : abs.toFixed(1)}%`;
}

/** Signed amount for transaction rows: "-20.00 USDT", "+50.00 USDT", "-GH₵ 100.00", "+0.0042 BTC" */
export function formatSignedAmount(amount: number, unit: string, isOutgoing: boolean, maxDecimals = 2) {
  const sign = isOutgoing ? "-" : "+";
  if (unit === "GH₵") return `${sign}GH₵ ${formatAmount(amount)}`;
  return `${sign}${formatAmount(amount, maxDecimals)} ${unit}`;
}

/** An amount with its unit: "GH₵ 100.00", "25.00 USDT", "0.0042 BTC". */
export function formatAssetAmount(amount: number, asset: "GHS" | "USDT" | "BTC") {
  if (asset === "GHS") return formatCedis(amount);
  return `${formatAmount(amount, asset === "BTC" ? 8 : 2)} ${asset}`;
}
