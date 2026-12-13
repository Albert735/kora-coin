import { Pressable, useWindowDimensions, View } from "react-native";

import { Sparkline } from "@/components/charts";
import { AppText } from "@/components/ui";
import { AssetIcon } from "@/components/wallet";
import { priceHistory, type MarketPair } from "@/data/mock";
import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";
import { formatChange } from "@/utils/formatCurrency";
import { formatPairPrice, formatPairPriceShort, pairLabel } from "@/utils/formatPrice";

type PairRowProps = {
  pair: MarketPair;
  onPress: () => void;
  showDivider?: boolean;
};

/** One rate in the Markets list: asset, pair, 24h trend line, price and change. */
export function PairRow({ pair, onPress, showDivider }: PairRowProps) {
  const { colors } = useTheme();
  // Small phones: drop the trend line so the name and price have room.
  const showTrend = useWindowDimensions().width >= 380;
  const isDown = pair.change24h < 0;
  const trendColor = isDown ? colors.error : pair.change24h > 0 ? colors.success : colors["text-secondary"];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${pairLabel(pair)}, ${formatPairPrice(pair, pair.price)}`}
      onPress={onPress}
      className={cn("flex-row items-center gap-3 py-3.5 active:opacity-70", showDivider && "border-t border-border")}
    >
      <AssetIcon code={pair.base} size={42} />
      <View className="min-w-0 flex-1">
        <AppText weight="medium" numberOfLines={1}>
          {pair.name}
        </AppText>
        <AppText variant="small" tone="secondary" numberOfLines={1}>
          {pairLabel(pair)}
        </AppText>
      </View>
      {showTrend ? <Sparkline values={priceHistory(pair, "1D")} color={trendColor} width={44} /> : null}
      <View className={showTrend ? "w-[112px] items-end" : "items-end"}>
        <AppText weight="medium" numeric numberOfLines={1}>
          {formatPairPriceShort(pair, pair.price)}
        </AppText>
        <AppText variant="small" numeric tone={isDown ? "error" : pair.change24h > 0 ? "success" : "secondary"}>
          {formatChange(pair.change24h)}
        </AppText>
      </View>
    </Pressable>
  );
}
