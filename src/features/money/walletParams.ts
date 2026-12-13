import { useLocalSearchParams } from "expo-router";

import type { MomoNetwork, MomoRecipient } from "@/types/wallet";

/** Route params for your own Mobile Money wallet, passed between Add money / Cash out screens. */
export function toWalletParams(wallet: MomoRecipient): Record<string, string> {
  return { phone: wallet.phone, network: wallet.network, name: wallet.registeredName };
}

export function useWalletFromParams(): MomoRecipient | null {
  const { phone, network, name } = useLocalSearchParams<{ phone?: string; network?: MomoNetwork; name?: string }>();
  return phone && network && name ? { phone, network, registeredName: name } : null;
}
