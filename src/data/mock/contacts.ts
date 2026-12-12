import type { Contact } from "@/types/wallet";

/** Demo contacts on Kora Coin. Fake people, fake numbers. */
export const MOCK_CONTACTS: Contact[] = [
  { id: "c1", name: "Ama Mensah", username: "ama.mensah", phone: "205550142" },
  { id: "c2", name: "Kwame Boateng", username: "kwameb", phone: "244410987" },
  { id: "c3", name: "Esi Owusu", username: "esi.owusu", phone: "558703321" },
  { id: "c4", name: "Yaw Adjei", username: "yaw", phone: "277419087" },
  { id: "c5", name: "Akosua Darko", username: "akosua", phone: "502196634" },
  { id: "c6", name: "Kojo Asamoah", username: "kojo.a", phone: "543318820" },
  { id: "c7", name: "Abena Frimpong", username: "abenaf", phone: "263390451" },
];

/** People you sent to most recently, shown as the avatar row. */
export const RECENT_CONTACT_IDS = ["c1", "c2", "c3", "c4", "c5"];
