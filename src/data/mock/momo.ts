import type { MomoNetwork } from "@/types/wallet";

export const MOMO_NETWORKS: Record<MomoNetwork, { name: string; short: string }> = {
  MTN: { name: "MTN MoMo", short: "MTN" },
  TELECEL: { name: "Telecel Cash", short: "Telecel" },
  AT: { name: "AT Money", short: "AT" },
};

export const MOMO_ORDER: MomoNetwork[] = ["MTN", "TELECEL", "AT"];

/** Fee for sending to a Mobile Money wallet: 1% of the amount, at least GH₵ 1. */
export const MOMO_FEE_RATE = 0.01;
export const MOMO_MIN_FEE_CEDIS = 1;

/** Names registered on some demo wallets. Other valid numbers get a made-up name. */
export const MOMO_REGISTERED_NAMES: Record<string, string> = {
  "241234567": "Kofi Asante",
  "205550142": "Ama Mensah",
  "244410987": "Kwame Boateng",
  "261239876": "Adwoa Sarpong",
};

const DEMO_NAMES = ["Kwabena Osei", "Afia Nyarko", "Kofi Antwi", "Akua Addo", "Ebo Quansah", "Mansa Tetteh", "Fiifi Arthur"];

/**
 * Simulated "name check" with the network.
 * Numbers ending in 0000 have no wallet, so the error can be shown in the demo.
 */
export function lookUpMomoName(phone: string): string | null {
  if (phone.endsWith("0000")) return null;
  if (MOMO_REGISTERED_NAMES[phone]) return MOMO_REGISTERED_NAMES[phone]!;
  const index = phone.split("").reduce((sum, d) => sum + Number(d), 0) % DEMO_NAMES.length;
  return DEMO_NAMES[index]!;
}
