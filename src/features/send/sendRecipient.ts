import { useLocalSearchParams } from "expo-router";

import { ALL_KORA_USERS, MOMO_NETWORKS } from "@/data/mock";
import type { SendRecipient } from "@/store/WalletProvider";
import type { MomoNetwork } from "@/types/wallet";
import { maskPhone } from "@/utils/phone";

/** Route params that carry the recipient between the Send screens. */
export type RecipientParams = {
  kind: "kora" | "momo";
  recipientId?: string;
  phone?: string;
  network?: MomoNetwork;
  name?: string;
};

export function toRecipientParams(recipient: SendRecipient): Record<string, string> {
  return recipient.kind === "kora"
    ? { kind: "kora", recipientId: recipient.contact.id }
    : { kind: "momo", phone: recipient.wallet.phone, network: recipient.wallet.network, name: recipient.wallet.registeredName };
}

function fromParams(params: Partial<RecipientParams>): SendRecipient | null {
  if (params.kind === "momo" && params.phone && params.network && params.name) {
    return { kind: "momo", wallet: { phone: params.phone, network: params.network, registeredName: params.name } };
  }
  const contact = ALL_KORA_USERS.find((c) => c.id === params.recipientId);
  return contact ? { kind: "kora", contact } : null;
}

/** Reads the recipient back out of the current screen's params. */
export function useRecipientFromParams() {
  const params = useLocalSearchParams<RecipientParams & Record<string, string>>();
  return { recipient: fromParams(params), params };
}

/** Name, one-line description and verified flag, for pills and review cards. */
export function describeRecipient(recipient: SendRecipient) {
  if (recipient.kind === "kora") {
    const { contact } = recipient;
    return {
      name: contact.name,
      firstName: contact.name.split(" ")[0]!,
      subtitle: `@${contact.username} · ${maskPhone(contact.phone)}`,
      isVerified: contact.isVerified,
      destination: "Kora Coin",
    };
  }
  const { wallet } = recipient;
  return {
    name: wallet.registeredName,
    firstName: wallet.registeredName.split(" ")[0]!,
    subtitle: `${MOMO_NETWORKS[wallet.network].name} · ${maskPhone(wallet.phone)}`,
    isVerified: false,
    destination: MOMO_NETWORKS[wallet.network].name,
  };
}
