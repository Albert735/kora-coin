import type { Asset, AssetCode } from "@/types/wallet";

export const ASSETS: Record<AssetCode, Asset> = {
  GHS: { code: "GHS", label: "GH₵ Cedi", unit: "", glyph: "₵", color: "cedi", decimals: 2 },
  USDT: { code: "USDT", label: "USDT", unit: "USDT", glyph: "₮", color: "usdt", decimals: 2 },
  BTC: { code: "BTC", label: "BTC", unit: "BTC", glyph: "₿", color: "btc", decimals: 8 },
};

/** Display order on Home and in pickers. */
export const ASSET_ORDER: AssetCode[] = ["GHS", "USDT", "BTC"];
