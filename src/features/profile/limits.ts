import type { Rates, Transaction } from "@/types/wallet";

/**
 * Demo spending limits for a verified (Ghana Card) account, in cedis.
 * Real limits would come from the licence conditions and AML rules.
 */
export const ACCOUNT_LIMITS = {
  verified: { daily: 10_000, monthly: 100_000 },
  unverified: { daily: 1_000, monthly: 5_000 },
};

const MONEY_OUT = new Set<Transaction["type"]>(["sent", "sent-momo", "cash-out"]);

/** How much has gone out today and this month, in cedis (other assets at today's rate). */
export function spentSoFar(transactions: Transaction[], rates: Rates, now = new Date()) {
  let today = 0;
  let month = 0;
  for (const tx of transactions) {
    if (!MONEY_OUT.has(tx.type) || tx.status === "failed") continue;
    const cedis = tx.amount * rates.priceInCedis[tx.asset];
    const sameMonth = tx.createdAt.getMonth() === now.getMonth() && tx.createdAt.getFullYear() === now.getFullYear();
    if (sameMonth) month += cedis;
    if (sameMonth && tx.createdAt.getDate() === now.getDate()) today += cedis;
  }
  return { today, month };
}
