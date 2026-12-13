import type { MarketPair } from "@/data/mock";

import { formatCedis } from "./formatCurrency";

/** Price in the pair's quote currency: "GH₵ 15.00" or "$106,666.67". */
export function formatPairPrice(pair: Pick<MarketPair, "quote">, value: number) {
  if (pair.quote === "GHS") return formatCedis(value);
  return `$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/** Shorter for lists: big prices drop the pesewas/cents ("GH₵ 1,600,000"). */
export function formatPairPriceShort(pair: Pick<MarketPair, "quote">, value: number) {
  if (value < 10_000) return formatPairPrice(pair, value);
  const whole = Math.round(value).toLocaleString("en-US");
  return pair.quote === "GHS" ? `GH₵ ${whole}` : `$${whole}`;
}

/** "USDT / GH₵" */
export function pairLabel(pair: Pick<MarketPair, "base" | "quote">) {
  return `${pair.base} / ${pair.quote === "GHS" ? "GH₵" : "USD"}`;
}
