import type { AssetCode } from "@/types/wallet";

/**
 * What a Kora Coin "pay me" QR code holds:
 *   koracoin://pay?u=kofi.asante            (just the account)
 *   koracoin://pay?u=kofi.asante&a=25&c=USDT (with a requested amount)
 */
export type PayRequest = {
  username: string;
  amount?: string;
  asset?: AssetCode;
};

const PREFIX = "koracoin://pay?";
const ASSETS: AssetCode[] = ["USDT", "GHS", "BTC"];

export function buildPayLink({ username, amount, asset }: PayRequest) {
  const params = [`u=${encodeURIComponent(username)}`];
  if (amount && Number(amount) > 0) {
    params.push(`a=${encodeURIComponent(amount)}`);
    if (asset) params.push(`c=${asset}`);
  }
  return PREFIX + params.join("&");
}

/** Reads a scanned code. Returns null if it isn't a Kora Coin pay code. */
export function parsePayLink(data: string): PayRequest | null {
  if (!data.startsWith(PREFIX)) return null;
  const params: Record<string, string> = {};
  for (const pair of data.slice(PREFIX.length).split("&")) {
    const [key, value = ""] = pair.split("=");
    if (key) params[key] = decodeURIComponent(value);
  }
  if (!params.u) return null;
  const asset = ASSETS.includes(params.c as AssetCode) ? (params.c as AssetCode) : undefined;
  const amount = params.a && /^\d+(\.\d+)?$/.test(params.a) ? params.a : undefined;
  return { username: params.u, amount, asset };
}
