import type { Balances, Rates, Transaction, User } from "@/types/wallet";

import { MOCK_CONTACTS } from "./contacts";

/** Fake test data only. No real money, no real blockchain. */

export const MOCK_USER: User = {
  firstName: "Kofi",
  lastName: "Asante",
  username: "kofi.asante",
  phone: "+233 24 123 4567",
};

export const MOCK_BALANCES: Balances = {
  GHS: 1240,
  USDT: 245.6,
  BTC: 0.0042,
};

/** Indicative rates. Prices are GH₵ per 1 unit. */
export const MOCK_RATES: Rates = {
  priceInCedis: { GHS: 1, USDT: 15, BTC: 1_600_000 },
  change24h: { GHS: 0, USDT: 0.02, BTC: -1.8 },
};

function daysAgo(days: number, hours: number, minutes: number) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hours, minutes, 0, 0);
  return d;
}

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: "t1",
    type: "sent",
    status: "completed",
    title: "Ama Mensah",
    asset: "USDT",
    amount: 20,
    fee: 0,
    counterparty: MOCK_CONTACTS[0],
    createdAt: daysAgo(0, 10, 24),
    reference: "KC-7F3A92C1",
  },
  {
    id: "t2",
    type: "received",
    status: "completed",
    title: "Kwame Boateng",
    counterparty: MOCK_CONTACTS[1],
    asset: "USDT",
    amount: 50,
    fee: 0,
    createdAt: daysAgo(1, 18, 40),
    reference: "KC-2B8D41E7",
  },
  {
    id: "t3",
    type: "deposit",
    status: "pending",
    title: "MTN MoMo deposit",
    asset: "USDT",
    amount: 100,
    fee: 0,
    createdAt: daysAgo(4, 9, 2),
    reference: "KC-9C1E07A4",
  },
];
