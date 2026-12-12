import { MOMO_FEE_RATE, MOMO_MIN_FEE_CEDIS } from "@/data/mock";
import type { AssetCode, Rates } from "@/types/wallet";

export type MomoQuote = {
  /** Fee in the asset being sent. */
  fee: number;
  /** Amount + fee: what leaves the wallet. */
  totalDebit: number;
  /** Cedis the Mobile Money wallet receives. */
  receiveCedis: number;
  /** GH₵ per 1 unit of the asset. */
  rate: number;
};

/** Mobile Money sends: recipient gets the full amount in cedis; the 1% fee (min GH₵ 1) is added on top. */
export function quoteMomoSend(asset: AssetCode, amount: number, rates: Rates): MomoQuote {
  const rate = rates.priceInCedis[asset];
  const receiveCedis = amount * rate;
  const feeCedis = amount > 0 ? Math.max(receiveCedis * MOMO_FEE_RATE, MOMO_MIN_FEE_CEDIS) : 0;
  const fee = feeCedis / rate;
  return { fee, totalDebit: amount + fee, receiveCedis, rate };
}
