/** The three assets Kora Coin supports. */
export type AssetCode = "GHS" | "USDT" | "BTC";

export type Asset = {
  code: AssetCode;
  /** Label shown on cards, e.g. "GH₵ Cedi". */
  label: string;
  /** Unit shown after amounts, e.g. "USDT". Empty for cedis (they use the GH₵ prefix). */
  unit: string;
  glyph: string;
  /** Color key from src/theme/colors.js. */
  color: "cedi" | "usdt" | "btc";
  decimals: number;
};

export type Balances = Record<AssetCode, number>;

/** Price of 1 unit of each asset in GH₵, plus 24h change in percent. */
export type Rates = {
  priceInCedis: Record<AssetCode, number>;
  change24h: Record<AssetCode, number>;
};

export type TransactionType = "sent" | "received" | "converted" | "deposit" | "cash-out";

export type TransactionStatus = "completed" | "pending" | "failed";

/** Someone you can send to. All demo contacts are Kora Coin users. */
export type Contact = {
  id: string;
  name: string;
  username: string;
  /** 9 local digits, e.g. "205550142". */
  phone: string;
};

export type Transaction = {
  id: string;
  type: TransactionType;
  status: TransactionStatus;
  /** Name shown in lists: a person, or e.g. "MTN MoMo deposit". */
  title: string;
  asset: AssetCode;
  amount: number;
  fee: number;
  createdAt: Date;
  reference: string;
  /** The other person, for sends and receives. */
  counterparty?: Contact;
  /** Optional message, e.g. "Lunch · Friday". */
  note?: string;
};

export type User = {
  firstName: string;
  lastName: string;
  username: string;
  phone: string;
};
