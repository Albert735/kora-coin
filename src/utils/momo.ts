import type { MomoNetwork } from "@/types/wallet";

/** Which network a Ghana number belongs to, from the two digits after +233 / 0. */
const PREFIX_NETWORK: Record<string, MomoNetwork> = {
  "24": "MTN",
  "25": "MTN",
  "53": "MTN",
  "54": "MTN",
  "55": "MTN",
  "59": "MTN",
  "20": "TELECEL",
  "50": "TELECEL",
  "26": "AT",
  "27": "AT",
  "56": "AT",
  "57": "AT",
};

/** "241234567" → "MTN". Null when the prefix isn't known: the user picks the network. */
export function detectMomoNetwork(localDigits: string): MomoNetwork | null {
  return PREFIX_NETWORK[localDigits.slice(0, 2)] ?? null;
}
