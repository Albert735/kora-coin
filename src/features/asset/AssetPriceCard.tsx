import { useMemo, useState } from "react";
import { View } from "react-native";

import { LineChart } from "@/components/charts";
import { AppText, Card } from "@/components/ui";
import { priceHistory, rangeLabel, type ChartRange, type MarketPair } from "@/data/mock";
import { RangeChips } from "@/features/markets";
import { useTheme } from "@/theme";
import { formatChange } from "@/utils/formatCurrency";
import { formatPairPrice } from "@/utils/formatPrice";

/** Price in cedis with a chart you can scrub and 1D–1Y ranges. */
export function AssetPriceCard({ pair, onOpenMarkets }: { pair: MarketPair; onOpenMarkets: () => void }) {
  const { colors } = useTheme();
  const [range, setRange] = useState<ChartRange>("1D");
  const [scrubIndex, setScrubIndex] = useState<number | null>(null);
  const values = useMemo(() => priceHistory(pair, range), [pair, range]);

  const shown = scrubIndex !== null ? values[scrubIndex]! : pair.price;
  const change = ((shown - values[0]!) / values[0]!) * 100;
  const tone = change < 0 ? "error" : change > 0 ? "success" : "secondary";
  const lineColor = range === "1D" ? (pair.change24h < 0 ? colors.error : colors.success) : colors.accent;

  return (
    <Card className="overflow-hidden px-0 pb-4">
      <View className="flex-row items-start justify-between px-5">
        <View>
          <AppText variant="small" tone="secondary">
            1 {pair.base} price
          </AppText>
          <AppText variant="amount-sm" numeric className="mt-1">
            {formatPairPrice(pair, shown)}
          </AppText>
          <AppText variant="small" tone={tone} numeric>
            {formatChange(change)} · {scrubIndex !== null ? "at this point" : rangeLabel(range).toLowerCase()}
          </AppText>
        </View>
        <AppText variant="small" tone="accent" onPress={onOpenMarkets} accessibilityRole="button">
          Set alert
        </AppText>
      </View>

      <View className="mt-4">
        <LineChart values={values} color={lineColor} height={170} onScrub={setScrubIndex} />
      </View>

      <View className="mt-4 px-5">
        <RangeChips value={range} onChange={setRange} />
      </View>
    </Card>
  );
}
