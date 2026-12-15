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

/**
 * Indicative rates. Prices are GH₵ per 1 unit.
 * Snapshot of real market levels on 15 Dec 2026 (demo, not live):
 * - USDT: Bank of Ghana dollar mid GH₵ 11.97; banks sold at GH₵ 12.05 to 12.35, so GH₵ 12.10.
 * - BTC: about US$45,700 (down about 5.5% on the day) × GH₵ 12.10 ≈ GH₵ 553,000.
 * Update these numbers to refresh every screen (markets, convert, balances, charts).
 */
export const MOCK_RATES: Rates = {
  priceInCedis: { GHS: 1, USDT: 12.1, BTC: 553_000 },
  change24h: { GHS: 0, USDT: 1.13, BTC: -5.5 },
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
