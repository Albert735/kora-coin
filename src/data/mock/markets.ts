import type { AssetCode } from "@/types/wallet";

import { MOCK_RATES } from "./wallet";

export type PairId = "USDT-GHS" | "BTC-USD" | "BTC-GHS";

export type MarketPair = {
  id: PairId;
  base: AssetCode;
  /** What the price is quoted in. USD only appears here (as a reference price). */
  quote: "GHS" | "USD";
  name: string;
  /** Current indicative price of 1 base unit. */
  price: number;
  change24h: number;
};

/** GH₵ per 1 USD (demo: same as USDT). */
export const USD_IN_CEDIS = MOCK_RATES.priceInCedis.USDT;

export const MARKET_PAIRS: MarketPair[] = [
  { id: "USDT-GHS", base: "USDT", quote: "GHS", name: "Tether", price: MOCK_RATES.priceInCedis.USDT, change24h: MOCK_RATES.change24h.USDT },
  { id: "BTC-USD", base: "BTC", quote: "USD", name: "Bitcoin", price: MOCK_RATES.priceInCedis.BTC / USD_IN_CEDIS, change24h: MOCK_RATES.change24h.BTC },
  { id: "BTC-GHS", base: "BTC", quote: "GHS", name: "Bitcoin", price: MOCK_RATES.priceInCedis.BTC, change24h: MOCK_RATES.change24h.BTC },
];

export type ChartRange = "1D" | "1W" | "1M" | "1Y";
export const CHART_RANGES: ChartRange[] = ["1D", "1W", "1M", "1Y"];

const POINTS: Record<ChartRange, number> = { "1D": 48, "1W": 56, "1M": 60, "1Y": 52 };
/** How much the price wanders per step, by range. Stablecoins barely move. */
const VOLATILITY: Record<ChartRange, number> = { "1D": 0.004, "1W": 0.009, "1M": 0.018, "1Y": 0.045 };

/**
 * Made-up but repeatable price history ending at today's price, for charts.
 * Same pair + range always draws the same line.
 */
export function priceHistory(pair: MarketPair, range: ChartRange): number[] {
  const steps = POINTS[range];
  const vol = VOLATILITY[range] * (pair.base === "USDT" ? 0.15 : 1);
  let seed = [...(pair.id + range)].reduce((s, c) => s * 31 + c.charCodeAt(0), 7) % 233280;
  const random = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  // Walk backwards from today's price, nudged so the start matches the 24h change on 1D.
  const values = [pair.price];
  for (let i = 1; i < steps; i++) {
    const drift = range === "1D" ? pair.change24h / 100 / steps : 0;
    values.unshift(values[0]! * (1 - drift + (random() - 0.5) * 2 * vol));
  }
  if (range === "1D") {
    // Bend the line so it starts exactly where the 24h change says it did.
    const ratio = pair.price / (1 + pair.change24h / 100) / values[0]!;
    return values.map((v, i) => v * ratio ** (1 - i / (steps - 1)));
  }
  return values;
}

/** Labels under the chart, oldest to newest. */
export function rangeLabel(range: ChartRange) {
  return { "1D": "Past 24 hours", "1W": "Past week", "1M": "Past month", "1Y": "Past year" }[range];
}
