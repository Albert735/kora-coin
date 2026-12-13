import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { View } from "react-native";

import { LineChart } from "@/components/charts";
import { ErrorState } from "@/components/feedback";
import { ScreenContainer, TopBar } from "@/components/layout";
import { AppButton, AppText, Card, DetailRows } from "@/components/ui";
import { AssetIcon } from "@/components/wallet";
import { MARKET_PAIRS, priceHistory, rangeLabel, type ChartRange, type PairId } from "@/data/mock";
import { AddAlertSheet, RangeChips } from "@/features/markets";
import { useAlerts } from "@/store/AlertsProvider";
import { useNotificationsStore } from "@/store/NotificationsProvider";
import { useTheme } from "@/theme";
import { formatChange } from "@/utils/formatCurrency";
import { formatPairPrice, pairLabel } from "@/utils/formatPrice";

/** Rate details (screen 19): price, chart with 1D–1Y and scrubbing, high/low, Set alert and Convert. */
export default function RateDetailsScreen() {
  const { pair: pairId } = useLocalSearchParams<{ pair: PairId }>();
  const pair = MARKET_PAIRS.find((p) => p.id === pairId);
  const { colors } = useTheme();
  const { addAlert } = useAlerts();
  const { notify } = useNotificationsStore();
  const [range, setRange] = useState<ChartRange>("1D");
  const [scrubIndex, setScrubIndex] = useState<number | null>(null);
  const [isAlertOpen, setIsAlertOpen] = useState(false);

  const values = useMemo(() => (pair ? priceHistory(pair, range) : []), [pair, range]);
  if (!pair) {
    return (
      <ScreenContainer>
        <TopBar title="Rate" />
        <ErrorState
          title="We couldn't find that rate"
          message="It may have been removed."
          actionLabel="Back to Markets"
          onRetry={() => router.replace("/markets")}
          className="mt-16"
        />
      </ScreenContainer>
    );
  }

  const shown = scrubIndex !== null ? values[scrubIndex]! : pair.price;
  const first = values[0]!;
  const change = ((shown - first) / first) * 100;
  const isDown = change < 0;
  const priceText = formatPairPrice(pair, shown);

  return (
    <ScreenContainer
      footer={
        <View className="flex-row gap-3">
          <AppButton title="Set alert" variant="secondary" icon="notifications-outline" className="flex-1" onPress={() => setIsAlertOpen(true)} />
          <AppButton
            title="Convert"
            className="flex-1"
            onPress={() => router.push({ pathname: "/convert", params: { from: "GHS", to: pair.base } })}
          />
        </View>
      }
    >
      <TopBar title={pairLabel(pair)} />

      <View className="mt-6 flex-row items-center gap-3">
        <AssetIcon code={pair.base} size={36} />
        <AppText tone="secondary">{pair.name}</AppText>
      </View>
      <AppText
        variant="amount"
        numeric
        className="mt-2"
        numberOfLines={1}
        // Long prices (GH₵ 1,600,000.00) step down so they never cut off.
        style={priceText.length > 13 ? { fontSize: 36, lineHeight: 44 } : undefined}
      >
        {priceText}
      </AppText>
      <AppText numeric tone={isDown ? "error" : change > 0 ? "success" : "secondary"}>
        {formatChange(change)} · {scrubIndex !== null ? "at this point" : rangeLabel(range).toLowerCase()}
      </AppText>

      <View className="-mx-screen mt-6">
        <LineChart values={values} color={colors.accent} height={210} onScrub={setScrubIndex} />
      </View>
      <AppText variant="caption" tone="faint" className="mt-2 text-center">
        Press and drag on the chart to see past prices
      </AppText>

      <View className="mt-5">
        <RangeChips value={range} onChange={setRange} />
      </View>

      <Card className="mt-5">
        <DetailRows
          rows={[
            { label: `${range} high`, value: formatPairPrice(pair, Math.max(...values)), numeric: true },
            { label: `${range} low`, value: formatPairPrice(pair, Math.min(...values)), numeric: true },
            { label: "24h change", value: formatChange(pair.change24h), numeric: true },
          ]}
        />
      </Card>
      <AppText variant="caption" tone="faint" className="mt-3 text-center">
        Indicative rate. The rate you get is shown before you confirm.
      </AppText>

      <AddAlertSheet
        visible={isAlertOpen}
        pair={pair}
        onClose={() => setIsAlertOpen(false)}
        onSave={(direction, price) => {
          addAlert({ pair: pair.id, direction, price });
          notify({
            kind: "price",
            title: "Price alert set",
            body: `We'll tell you when ${pairLabel(pair)} ${direction === "above" ? "goes above" : "drops below"} ${formatPairPrice(pair, price)}.`,
            link: { pathname: "/markets/[pair]", params: { pair: pair.id } },
          });
        }}
      />
    </ScreenContainer>
  );
}
