import { useMemo } from "react";

import { ASSET_ORDER, MOCK_USER } from "@/data/mock";
import { useSession } from "@/store/SessionProvider";
import { useWalletStore } from "@/store/WalletProvider";
import type { Transaction } from "@/types/wallet";
import { balanceChangesToday } from "@/utils/balanceChanges";
import { formatInternationalPhone } from "@/utils/phone";

/**
 * Everything screens need about the wallet: the user, balances, history,
 * totals and the send action. Reads the live wallet store.
 */
export function useWallet() {
  const session = useSession();
  const store = useWalletStore();

  return useMemo(() => {
    const { balances, transactions, rates } = store;
    const { priceInCedis } = rates;
    const totalInCedis = ASSET_ORDER.reduce((sum, code) => sum + balances[code] * priceInCedis[code], 0);

    // Money in and out this month, in USDT (other assets converted at the current rate).
    const now = new Date();
    const thisMonth = transactions.filter(
      (tx) =>
        tx.status !== "failed" &&
        tx.createdAt.getMonth() === now.getMonth() &&
        tx.createdAt.getFullYear() === now.getFullYear(),
    );
    const inUsdt = (tx: Transaction) => (tx.amount * priceInCedis[tx.asset]) / priceInCedis.USDT;
    const monthIn = thisMonth.filter((tx) => tx.type === "received" || tx.type === "deposit").reduce((s, tx) => s + inUsdt(tx), 0);
    const monthOut = thisMonth.filter((tx) => tx.type === "sent" || tx.type === "sent-momo" || tx.type === "cash-out").reduce((s, tx) => s + inUsdt(tx), 0);

    // What went up or down today, per asset, and the total in USDT.
    const changeToday = balanceChangesToday(transactions, now);
    const totalChangeToday =
      ASSET_ORDER.reduce((sum, code) => sum + changeToday[code] * priceInCedis[code], 0) / priceInCedis.USDT;

    return {
      // The name and number entered during onboarding, falling back to the demo user.
      user: {
        ...MOCK_USER,
        firstName: session.firstName || MOCK_USER.firstName,
        lastName: session.lastName || MOCK_USER.lastName,
        // Demo: the @username is made from the name, e.g. "kofi.asante".
        username: session.firstName
          ? `${session.firstName}.${session.lastName}`.toLowerCase().replace(/[^a-z0-9.]/g, "")
          : MOCK_USER.username,
        phone: session.phone ? formatInternationalPhone(session.phone) : MOCK_USER.phone,
        /** 9 local digits. */
        localPhone: session.phone || "241234567",
      },
      balances,
      rates,
      transactions,
      totalInCedis,
      /** Total shown in digital dollars, the app's main unit. */
      totalInUsdt: totalInCedis / priceInCedis.USDT,
      usdtRate: priceInCedis.USDT,
      monthIn,
      monthOut,
      changeToday,
      totalChangeToday,
      monthName: now.toLocaleDateString("en-GB", { month: "long" }),
      send: store.send,
      startDeposit: store.startDeposit,
      finishDeposit: store.finishDeposit,
      cashOut: store.cashOut,
      convert: store.convert,
      getTransaction: store.getTransaction,
      hasSentTo: store.hasSentTo,
    };
  }, [store, session.firstName, session.lastName, session.phone]);
}
