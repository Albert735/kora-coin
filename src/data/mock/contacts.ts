import type { Contact } from "@/types/wallet";

/** People in your phone's contacts who are on Kora Coin. Fake people, fake numbers. */
export const MOCK_CONTACTS: Contact[] = [
  { id: "c1", name: "Ama Mensah", username: "ama.mensah", phone: "205550142", isVerified: true },
  { id: "c2", name: "Kwame Boateng", username: "kwameb", phone: "244410987", isVerified: true },
  { id: "c3", name: "Esi Owusu", username: "esi.owusu", phone: "558703321", isVerified: true },
  { id: "c4", name: "Yaw Adjei", username: "yaw", phone: "277419087", isVerified: true },
  { id: "c5", name: "Akosua Darko", username: "akosua", phone: "502196634", isVerified: true },
  { id: "c6", name: "Kojo Asamoah", username: "kojo.a", phone: "543318820", isVerified: true },
  { id: "c7", name: "Abena Frimpong", username: "abenaf", phone: "263390451", isVerified: true },
];

/** People you sent to most recently, shown as the avatar row. */
export const RECENT_CONTACT_IDS = ["c1", "c2", "c3", "c4", "c5"];

/**
 * Other Kora Coin users, not in your contacts. Only found by their FULL phone
 * number or EXACT @username, never by partial search.
 * u3 shows why the verified name matters: "@ama.mensah1" is not Ama Mensah.
 */
export const KORA_DIRECTORY: Contact[] = [
  { id: "u1", name: "Nana Yeboah", username: "nanay", phone: "241112233", isVerified: true },
  { id: "u2", name: "Efua Ansah", username: "efua.ansah", phone: "556667788", isVerified: true },
  { id: "u3", name: "Yaw Boakye", username: "ama.mensah1", phone: "593334455", isVerified: true },
  { id: "u4", name: "Selorm Agbeko", username: "selorm", phone: "209998877", isVerified: false },
];

/** Every Kora Coin user the demo knows about. */
export const ALL_KORA_USERS: Contact[] = [...MOCK_CONTACTS, ...KORA_DIRECTORY];

/** Words no username may contain, so nobody can pose as staff. */
export const RESERVED_USERNAME_WORDS = ["kora", "support", "admin", "official", "help", "staff", "security"];
