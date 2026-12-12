import { ALL_KORA_USERS } from "@/data/mock";
import type { Contact } from "@/types/wallet";
import { parsePayLink, type PayRequest } from "@/utils/payLink";

export type ScanResult =
  | { ok: true; contact: Contact; request: PayRequest }
  | { ok: false; title: string; message: string };

/** Turns a scanned QR into a Kora Coin user to pay, or a friendly reason it can't be used. */
export function resolveScan(data: string, ownUsername: string): ScanResult {
  const request = parsePayLink(data);
  if (!request) {
    return { ok: false, title: "Not a Kora Coin code", message: "This QR code isn't a Kora Coin payment code." };
  }
  if (request.username.toLowerCase() === ownUsername.toLowerCase()) {
    return { ok: false, title: "That's your own code", message: "Ask the person you're paying to show their code." };
  }
  const contact = ALL_KORA_USERS.find((c) => c.username.toLowerCase() === request.username.toLowerCase());
  if (!contact) {
    return { ok: false, title: "Account not found", message: `There's no Kora Coin account for @${request.username}.` };
  }
  return { ok: true, contact, request };
}
