import { Pressable, View } from "react-native";

import { SectionHeader } from "@/components/layout";
import { Appear, useChangeFlash, useCountUp } from "@/components/motion";
import { AppText, Card } from "@/components/ui";
import { AssetIcon } from "@/components/wallet";
import { ASSET_NAMES, ASSET_ORDER, ASSETS } from "@/data/mock";
import type { AssetCode, Balances, Rates } from "@/types/wallet";
import { todayLine } from "@/utils/balanceChanges";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";

type AssetListProps = {
  balances: Balances;
  rates: Rates;
  /** How much each balance went up or down today. */
  changeToday: Balances;
  onAssetPress?: (code: AssetCode) => void;
  onConvertPress?: () => void;
};

function AssetRow({
  code,
  balance,
  rates,
  changeToday,
  onPress,
}: {
  code: AssetCode;
  balance: number;
  rates: Rates;
  changeToday: number;
  onPress?: () => void;
}) {
  const asset = ASSETS[code];
  const isCedi = code === "GHS";
  // The balance counts to its new value and flashes green or red when it changes (send, convert…).
  const shown = useCountUp(balance, 900);
  const flash = useChangeFlash(balance);
  const line = todayLine(code, changeToday, rates.change24h[code]);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${ASSET_NAMES[code]} details`}
      onPress={onPress}
      className="flex-row items-center gap-3 py-3 active:opacity-70"
    >
      <AssetIcon code={code} size={42} />
      <View className="min-w-0 flex-1">
        <AppText weight="medium">{ASSET_NAMES[code]}</AppText>
        <AppText variant="small" tone={line.tone} numeric numberOfLines={1}>
          {line.text}
        </AppText>
      </View>
      <View className="flex-shrink-0 items-end">
        <AppText
          weight="medium"
          numeric
          tone={
            flash === "up" ? "success" : flash === "down" ? "error" : "primary"
          }
        >
          {isCedi
            ? formatCedis(shown)
            : `${formatAmount(shown, asset.decimals)} ${asset.unit}`}
        </AppText>
        {isCedi ? (
          <AppText variant="small" tone="secondary">
            Ready to convert
          </AppText>
        ) : (
          <AppText variant="small" tone="secondary" numeric>
            ≈ {formatCedis(shown * rates.priceInCedis[code], 0)}
          </AppText>
        )}
      </View>
    </Pressable>
  );
}

/** "Your assets" card: one row per asset with balance, cedi value, and how it moved today. */
export function AssetList({
  balances,
  rates,
  changeToday,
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
        {ASSET_ORDER.map((code, index) => (
          <Appear key={code} delay={350 + index * 70}>
            <AssetRow
              code={code}
              balance={balances[code]}
              rates={rates}
              changeToday={changeToday[code]}
              onPress={() => onAssetPress?.(code)}
            />
          </Appear>
        ))}
      </View>
    </Card>
  );
}
