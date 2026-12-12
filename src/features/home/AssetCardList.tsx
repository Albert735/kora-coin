import { View } from "react-native";

import { ASSET_ORDER } from "@/data/mock";
import type { AssetCode, Balances, Rates } from "@/types/wallet";

import { AssetCard } from "./AssetCard";

type AssetCardListProps = {
  balances: Balances;
  rates: Rates;
  onAssetPress?: (code: AssetCode) => void;
};

/** Row of asset cards (GH₵, USDT, BTC), sharing the width equally. */
export function AssetCardList({ balances, rates, onAssetPress }: AssetCardListProps) {
  return (
    <View className="flex-row gap-3">
      {ASSET_ORDER.map((code) => (
        <AssetCard
          key={code}
          code={code}
          balance={balances[code]}
          valueInCedis={balances[code] * rates.priceInCedis[code]}
          change24h={rates.change24h[code]}
          onPress={() => onAssetPress?.(code)}
        />
      ))}
    </View>
  );
}
