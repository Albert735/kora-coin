import { ASSETS } from "@/data/mock";
import type { AssetCode } from "@/types/wallet";

import { formatAmount, formatCedis } from "./formatCurrency";

/** Writes a rate the readable way round: "1 USDT = GH₵ 15.00" rather than "1 GH₵ = 0.0667 USDT". */
export function formatRate(from: AssetCode, to: AssetCode, rate: number) {
  const unit = (a: AssetCode) => ASSETS[a].unit || "GH₵";
  const money = (a: AssetCode, v: number) => (a === "GHS" ? formatCedis(v) : `${formatAmount(v, v < 1 ? 8 : 2)} ${unit(a)}`);
  // Show "1 of the more valuable asset = X of the other".
  return rate >= 1 ? `1 ${unit(from)} = ${money(to, rate)}` : `1 ${unit(to)} = ${money(from, 1 / rate)}`;
}
