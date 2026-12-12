/** formatCedis(24850) → "GH₵ 24,850.00" */
export function formatCedis(amount: number) {
  return `GH₵ ${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/** formatCrypto(0.002, "BTC") → "0.002 BTC" */
export function formatCrypto(amount: number, symbol: "USDT" | "BTC") {
  const maxDecimals = symbol === "BTC" ? 8 : 2;
  return `${amount.toLocaleString("en-US", { maximumFractionDigits: maxDecimals })} ${symbol}`;
}
