import { Pressable, View } from "react-native";

import { SectionHeader } from "@/components/layout";
import { AppText, Card } from "@/components/ui";
import { AssetIcon } from "@/components/wallet";
import { Appear } from "@/components/motion";
import { ASSET_NAMES, ASSET_ORDER, ASSETS } from "@/data/mock";
import type { AssetCode, Balances, Rates } from "@/types/wallet";
import {
  formatAmount,
  formatChange,
  formatCedis,
} from "@/utils/formatCurrency";

type AssetListProps = {
  balances: Balances;
  rates: Rates;
  onAssetPress?: (code: AssetCode) => void;
  onConvertPress?: () => void;
};

/** "Your assets" card: one row per asset with balance, cedi value and 24h change. */
export function AssetList({
  balances,
  rates,
  onAssetPress,
  onConvertPress,
}: AssetListProps) {
  return (
    <Card>
      <SectionHeader
        title="Your assets"
        actionLabel="Convert"
        onActionPress={onConvertPress}
      />
      <View className="mt-2">
        {ASSET_ORDER.map((code, index) => {
          const asset = ASSETS[code];
          const change = rates.change24h[code];
          const isCedi = code === "GHS";
          return (
            <Appear key={code} delay={350 + index * 70}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${ASSET_NAMES[code]} details`}
                onPress={() => onAssetPress?.(code)}
                className="flex-row items-center gap-3 py-3 active:opacity-70"
              >
                <AssetIcon code={code} size={42} />
                <View className="flex-1">
                  <AppText weight="medium">{ASSET_NAMES[code]}</AppText>
                  <AppText
                    variant="small"
                    tone={
                      change < 0
                        ? "error"
                        : change > 0
                          ? "success"
                          : "secondary"
                    }
                    numeric
                  >
                    {formatChange(change)} today
                  </AppText>
                </View>
                <View className="items-end">
                  <AppText weight="medium" numeric>
                    {isCedi
                      ? formatCedis(balances[code])
                      : `${formatAmount(balances[code], asset.decimals)} ${asset.unit}`}
                  </AppText>
                  {!isCedi ? (
                    <AppText variant="small" tone="secondary" numeric>
                      ≈{" "}
                      {formatCedis(
                        balances[code] * rates.priceInCedis[code],
                        0,
                      )}
                    </AppText>
                  ) : (
                    <AppText variant="small" tone="secondary">
                      Cedi wallet
                    </AppText>
                  )}
                </View>
              </Pressable>
            </Appear>
          );
        })}
      </View>
    </Card>
  );
}
