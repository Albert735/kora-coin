import { ALL_KORA_USERS, MOCK_CONTACTS, RESERVED_USERNAME_WORDS } from "@/data/mock";
import type { Contact } from "@/types/wallet";
import { toLocalDigits, validateGhanaPhone } from "@/utils/phone";

export type KoraSearchResult = {
  /** Matches from your own contacts. Partial search only ever looks here. */
  contacts: Contact[];
  /** A Kora Coin user found by their FULL number or EXACT @username, who isn't in your contacts. */
  exactMatch: Contact | null;
  /** A full, valid number with no Kora Coin account (offer Mobile Money instead). */
  phoneWithNoAccount: string | null;
  /** The search looks like someone posing as staff (support, admin, kora...). */
  looksLikeStaff: boolean;
};

/**
 * Privacy and safety rules for finding people:
 * - Partial text ("ama") only searches your contacts, so strangers can't be browsed.
 * - Anyone else needs their full phone number or exact @username.
 */
export function searchKoraUsers(rawQuery: string): KoraSearchResult {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return { contacts: MOCK_CONTACTS, exactMatch: null, phoneWithNoAccount: null, looksLikeStaff: false };
  }

  const username = query.replace(/^@/, "");
  const digits = toLocalDigits(query);
  const isFullPhone = /^[\d\s+]+$/.test(query) && digits.length === 9 && !validateGhanaPhone(digits);

  const contacts = MOCK_CONTACTS.filter(
    (c) =>
      c.name.toLowerCase().includes(username) ||
      c.username.toLowerCase().includes(username) ||
      (digits.length >= 3 && /^[\d\s+]+$/.test(query) && c.phone.includes(digits)),
  );

  const exact = isFullPhone
    ? ALL_KORA_USERS.find((c) => c.phone === digits)
    : ALL_KORA_USERS.find((c) => c.username.toLowerCase() === username);
  const exactMatch = exact && !contacts.some((c) => c.id === exact.id) ? exact : null;

  return {
    contacts,
    exactMatch,
    phoneWithNoAccount: isFullPhone && !exact ? digits : null,
    looksLikeStaff: RESERVED_USERNAME_WORDS.some((word) => username.includes(word)),
  };
}
