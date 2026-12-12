import { useMemo } from "react";

import { ASSET_ORDER, MOCK_USER } from "@/data/mock";
import { useSession } from "@/store/SessionProvider";
import { useWalletStore } from "@/store/WalletProvider";
import type { Transaction } from "@/types/wallet";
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
      (tx) => tx.createdAt.getMonth() === now.getMonth() && tx.createdAt.getFullYear() === now.getFullYear(),
    );
    const inUsdt = (tx: Transaction) => (tx.amount * priceInCedis[tx.asset]) / priceInCedis.USDT;
    const monthIn = thisMonth.filter((tx) => tx.type === "received" || tx.type === "deposit").reduce((s, tx) => s + inUsdt(tx), 0);
    const monthOut = thisMonth.filter((tx) => tx.type === "sent" || tx.type === "sent-momo" || tx.type === "cash-out").reduce((s, tx) => s + inUsdt(tx), 0);

    return {
      // The name and number entered during onboarding, falling back to the demo user.
      user: {
        ...MOCK_USER,
        firstName: session.firstName || MOCK_USER.firstName,
        lastName: session.lastName || MOCK_USER.lastName,
        phone: session.phone ? formatInternationalPhone(session.phone) : MOCK_USER.phone,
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
      monthName: now.toLocaleDateString("en-GB", { month: "long" }),
      send: store.send,
      getTransaction: store.getTransaction,
      hasSentTo: store.hasSentTo,
    };
  }, [store, session.firstName, session.lastName, session.phone]);
}
