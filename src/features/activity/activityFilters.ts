import type { Transaction, TransactionType } from "@/types/wallet";

export type ActivityFilter = "all" | "sent" | "received" | "momo" | "deposits";

export const ACTIVITY_FILTERS: { value: ActivityFilter; label: string; types?: TransactionType[] }[] = [
  { value: "all", label: "All" },
  { value: "sent", label: "Sent", types: ["sent"] },
  { value: "received", label: "Received", types: ["received"] },
  { value: "momo", label: "Mobile Money", types: ["sent-momo", "cash-out"] },
  { value: "deposits", label: "Deposits", types: ["deposit"] },
];

export function filterTransactions(transactions: Transaction[], filter: ActivityFilter) {
  const types = ACTIVITY_FILTERS.find((f) => f.value === filter)?.types;
  return types ? transactions.filter((tx) => types.includes(tx.type)) : transactions;
}

export type TransactionGroup = { title: string; transactions: Transaction[] };

/** Splits a newest-first list into Today, Yesterday, This week and Earlier. */
export function groupByDay(transactions: Transaction[], now = new Date()): TransactionGroup[] {
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const day = 86_400_000;
  const buckets: TransactionGroup[] = [
    { title: "Today", transactions: [] },
    { title: "Yesterday", transactions: [] },
    { title: "This week", transactions: [] },
    { title: "Earlier", transactions: [] },
  ];
  for (const tx of [...transactions].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())) {
    const t = tx.createdAt.getTime();
    const bucket = t >= startOfToday ? 0 : t >= startOfToday - day ? 1 : t >= startOfToday - 6 * day ? 2 : 3;
    buckets[bucket]!.transactions.push(tx);
  }
  return buckets.filter((b) => b.transactions.length > 0);
}
