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

export type TransactionType =
  | "sent" // to another Kora Coin user
  | "sent-momo" // to someone else's Mobile Money wallet
  | "received"
  | "converted"
  | "deposit" // Mobile Money into Kora Coin
  | "cash-out"; // Kora Coin to your own Mobile Money

export type TransactionStatus = "completed" | "pending" | "failed";

/** A Kora Coin user you can send to. */
export type Contact = {
  id: string;
  /** Legal name from their Ghana Card. This is what's shown before you send, never a nickname. */
  name: string;
  username: string;
  /** 9 local digits, e.g. "205550142". */
  phone: string;
  /** Identity checked with the Ghana Card. */
  isVerified: boolean;
};

export type MomoNetwork = "MTN" | "TELECEL" | "AT";

/** Someone's Mobile Money wallet. */
export type MomoRecipient = {
  network: MomoNetwork;
  /** 9 local digits. */
  phone: string;
  /** Name registered on the wallet with the network. */
  registeredName: string;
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
  /** The other person, for Kora Coin sends and receives. */
  counterparty?: Contact;
  /** The wallet, for sends to Mobile Money. */
  momo?: MomoRecipient;
  /** Cedis the Mobile Money wallet received (sends and cash outs), and the rate used. */
  receivedCedis?: number;
  /** Cedis paid from Mobile Money (deposits). */
  paidCedis?: number;
  /** Conversions: what you got, and in which asset. `asset`/`amount` are what you gave. */
  toAsset?: AssetCode;
  toAmount?: number;
  rate?: number;
  /** Optional message, e.g. "Lunch · Friday". */
  note?: string;
};

export type User = {
  firstName: string;
  lastName: string;
  username: string;
  phone: string;
};
