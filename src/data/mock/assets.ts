import type { Asset, AssetCode } from "@/types/wallet";

export const ASSETS: Record<AssetCode, Asset> = {
  GHS: { code: "GHS", label: "GH₵ Cedi", unit: "", glyph: "₵", color: "cedi", decimals: 2 },
  USDT: { code: "USDT", label: "USDT", unit: "USDT", glyph: "₮", color: "usdt", decimals: 2 },
  BTC: { code: "BTC", label: "BTC", unit: "BTC", glyph: "₿", color: "btc", decimals: 8 },
};

/** Display order on Home and in pickers. */
export const ASSET_ORDER: AssetCode[] = ["GHS", "USDT", "BTC"];

/** Full names shown next to the logos. */
export const ASSET_NAMES: Record<AssetCode, string> = { GHS: "Ghana Cedi", USDT: "Tether", BTC: "Bitcoin" };

/** Asset details → About. Plain words, no hype. */
export const ASSET_ABOUT: Record<AssetCode, { summary: string; rows: { label: string; value: string }[]; caution?: string }> = {
  GHS: {
    summary:
      "Cedis in your Kora Coin wallet. Same value as cash: GH₵ 1 is always GH₵ 1. Add them from Mobile Money and cash out to your own MoMo wallet.",
    rows: [
      { label: "Add money", value: "Free" },
      { label: "Cash out", value: "1% (min GH₵ 1)" },
      { label: "To a Kora Coin user", value: "Instant · free" },
    ],
  },
  USDT: {
    summary:
      "Tether (USDT) is a stablecoin designed to stay close to US$1. People use it to hold dollars and send money without waiting for banks.",
    rows: [
      { label: "Price", value: "Follows the US dollar" },
      { label: "To a Kora Coin user", value: "Instant · free" },
      { label: "To an outside wallet", value: "Coming soon" },
    ],
  },
  BTC: {
    summary:
      "Bitcoin is the first and largest digital currency. There will only ever be 21 million, and its price can rise or fall a lot in a day.",
    rows: [
      { label: "Supply", value: "21 million max" },
      { label: "To a Kora Coin user", value: "Instant · free" },
      { label: "To an outside wallet", value: "Coming soon" },
    ],
    caution: "Bitcoin's price moves a lot. Only keep what you can afford to see go down.",
  },
};
