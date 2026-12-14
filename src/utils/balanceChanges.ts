import { ASSETS } from "@/data/mock";
import type { AssetCode, Balances, Transaction } from "@/types/wallet";

import { formatChange, formatSignedAmount } from "./formatCurrency";

const EMPTY: Balances = { GHS: 0, USDT: 0, BTC: 0 };

/**
 * How much each balance went up or down today, from today's finished transactions:
 * money in adds, money out takes away the amount plus its fee, and a conversion takes from
 * one asset and adds to the other. Pending and failed transactions don't count.
 */
export function balanceChangesToday(
  transactions: Transaction[],
  now = new Date(),
): Balances {
  const change = { ...EMPTY };
  const add = (code: AssetCode, value: number) => {
    change[code] += value;
  };
  for (const tx of transactions) {
    if (
      tx.status !== "completed" ||
      tx.createdAt.toDateString() !== now.toDateString()
    )
      continue;
    switch (tx.type) {
      case "received":
      case "deposit":
        add(tx.asset, tx.amount);
        break;
      case "sent":
      case "sent-momo":
      case "cash-out":
        add(tx.asset, -(tx.amount + tx.fee));
        break;
      case "converted":
        add(tx.asset, -tx.amount);
        if (tx.toAsset && tx.toAmount !== undefined)
          add(tx.toAsset, tx.toAmount);
        break;
    }
  }
  return change;
}

/** "+GH₵ 1,492.50 today" when the balance moved today, otherwise the price change: "+0.02% today". */
export function todayLine(
  code: AssetCode,
  changeToday: number,
  priceChange: number,
) {
  const asset = ASSETS[code];
  if (Math.abs(changeToday) >= 10 ** -asset.decimals) {
    return {
      text: `${formatSignedAmount(Math.abs(changeToday), asset.unit || "GH₵", changeToday < 0, asset.decimals)} today`,
      tone: changeToday < 0 ? ("error" as const) : ("success" as const),
    };
  }
  return {
    text: `${formatChange(priceChange)} today`,
    tone:
      priceChange < 0
        ? ("error" as const)
        : priceChange > 0
          ? ("success" as const)
          : ("secondary" as const),
  };
}
