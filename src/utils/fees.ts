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

/** Fee for turning cedis into USDT when adding money: 1%. Keeping cedis is free. */
export const DEPOSIT_CONVERSION_FEE = 0.01;

export type DepositQuote = {
  /** What lands in the wallet, in the chosen asset. */
  receive: number;
  /** Fee in cedis (0 when keeping cedis). */
  feeCedis: number;
  /** GH₵ per 1 USDT, when converting. */
  rate: number;
};

/** Add money: pay `cedis` from Mobile Money, receive cedis (free) or USDT (1% fee). */
export function quoteDeposit(cedis: number, receiveAs: "GHS" | "USDT", rates: Rates): DepositQuote {
  if (receiveAs === "GHS") return { receive: cedis, feeCedis: 0, rate: 1 };
  const feeCedis = cedis * DEPOSIT_CONVERSION_FEE;
  const rate = rates.priceInCedis.USDT;
  return { receive: (cedis - feeCedis) / rate, feeCedis, rate };
}

/** Limits for one Mobile Money deposit or cash out, in cedis. */
export const MOMO_LIMITS = { min: 5, max: 10_000 };

/** Fee for converting between your own assets: 0.5%, taken from what you convert. */
export const CONVERT_FEE = 0.005;

export type ConvertQuote = {
  /** Units of `to` per 1 unit of `from`. */
  rate: number;
  /** Fee in the `from` asset. */
  fee: number;
  /** What you get, in the `to` asset. */
  receive: number;
};

/** Convert `amount` of `from` into `to` at `rate` (to per from). */
export function quoteConvert(amount: number, rate: number): ConvertQuote {
  const fee = amount * CONVERT_FEE;
  return { rate, fee, receive: (amount - fee) * rate };
}

/** Indicative rate between two assets, from GH₵ prices: units of `to` per 1 `from`. */
export function crossRate(from: AssetCode, to: AssetCode, rates: Rates) {
  return rates.priceInCedis[from] / rates.priceInCedis[to];
}
