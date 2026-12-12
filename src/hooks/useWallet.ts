import { useMemo } from "react";

import { ASSET_ORDER, MOCK_BALANCES, MOCK_RATES, MOCK_TRANSACTIONS, MOCK_USER } from "@/data/mock";
import { useSession } from "@/store/SessionProvider";
import { formatInternationalPhone } from "@/utils/phone";

/**
 * Wallet data for screens. Reads mock data for now; later this reads from
 * src/store so sends and conversions update balances. Screens won't change.
 */
export function useWallet() {
  const session = useSession();

  return useMemo(() => {
    const { priceInCedis } = MOCK_RATES;
    const totalInCedis = ASSET_ORDER.reduce((sum, code) => sum + MOCK_BALANCES[code] * priceInCedis[code], 0);

    // Money in and out this month, in USDT (cedi amounts converted at the current rate).
    const now = new Date();
    const thisMonth = MOCK_TRANSACTIONS.filter(
      (tx) => tx.createdAt.getMonth() === now.getMonth() && tx.createdAt.getFullYear() === now.getFullYear(),
    );
    const inUsdt = (tx: (typeof MOCK_TRANSACTIONS)[number]) => (tx.amount * priceInCedis[tx.asset]) / priceInCedis.USDT;
    const monthIn = thisMonth.filter((tx) => tx.type === "received" || tx.type === "deposit").reduce((s, tx) => s + inUsdt(tx), 0);
    const monthOut = thisMonth.filter((tx) => tx.type === "sent" || tx.type === "cash-out").reduce((s, tx) => s + inUsdt(tx), 0);

    return {
      // The name and number entered during onboarding, falling back to the demo user.
      user: {
        ...MOCK_USER,
        firstName: session.firstName || MOCK_USER.firstName,
        lastName: session.lastName || MOCK_USER.lastName,
        phone: session.phone ? formatInternationalPhone(session.phone) : MOCK_USER.phone,
      },
      balances: MOCK_BALANCES,
      rates: MOCK_RATES,
      transactions: MOCK_TRANSACTIONS,
      totalInCedis,
      /** Total shown in digital dollars, the app's main unit. */
      totalInUsdt: totalInCedis / priceInCedis.USDT,
      usdtRate: priceInCedis.USDT,
      monthIn,
      monthOut,
      monthName: now.toLocaleDateString("en-GB", { month: "long" }),
    };
  }, [session.firstName, session.lastName, session.phone]);
}
