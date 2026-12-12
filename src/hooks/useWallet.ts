import { useMemo } from "react";

import { ASSET_ORDER, MOCK_BALANCES, MOCK_RATES, MOCK_TRANSACTIONS, MOCK_USER } from "@/data/mock";

/**
 * Wallet data for screens. Reads mock data for now; later this reads from
 * src/store so sends and conversions update balances. Screens won't change.
 */
export function useWallet() {
  return useMemo(() => {
    const { priceInCedis } = MOCK_RATES;
    const totalInCedis = ASSET_ORDER.reduce((sum, code) => sum + MOCK_BALANCES[code] * priceInCedis[code], 0);

    return {
      user: MOCK_USER,
      balances: MOCK_BALANCES,
      rates: MOCK_RATES,
      transactions: MOCK_TRANSACTIONS,
      totalInCedis,
      /** Total shown in digital dollars, the app's main unit. */
      totalInUsdt: totalInCedis / priceInCedis.USDT,
      usdtRate: priceInCedis.USDT,
    };
  }, []);
}
