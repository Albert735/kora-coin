import type { Share as ShareType } from "react-native";

import { ASSETS, MOMO_NETWORKS } from "@/data/mock";
import type { Transaction } from "@/types/wallet";

import { formatAmount, formatCedis } from "./formatCurrency";

/** Plain-text receipt for the phone's share menu. */
export function receiptText(tx: Transaction) {
  const unit = ASSETS[tx.asset].unit || "GH₵";
  const amount = tx.asset === "GHS" ? formatCedis(tx.amount) : `${formatAmount(tx.amount, ASSETS[tx.asset].decimals)} ${unit}`;
  const verb = tx.type === "received" ? "Received" : tx.type === "deposit" ? "Added" : tx.type === "cash-out" ? "Cashed out" : "Sent";
  const party =
    tx.type === "received" ? `from ${tx.title}` : tx.type === "deposit" ? "from Mobile Money" : tx.type === "cash-out" ? "" : `to ${tx.title}`;
  const network = tx.momo ? ` (${MOMO_NETWORKS[tx.momo.network].name})` : "";
  const date = tx.createdAt.toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

  return [
    "Kora Coin receipt",
    `${verb} ${amount} ${party}${network}`,
    tx.receivedCedis ? `They received ${formatCedis(tx.receivedCedis)}` : null,
    date,
    `Reference: ${tx.reference}`,
    `Status: ${tx.status[0]!.toUpperCase()}${tx.status.slice(1)}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function shareReceipt(tx: Transaction, share: typeof ShareType) {
  return share.share({ message: receiptText(tx) }).catch(() => {});
}
