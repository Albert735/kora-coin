import { router } from "expo-router";
import { View } from "react-native";

import { NoticeBox } from "@/components/feedback";
import {
  ScreenContainer,
  ScreenHeader,
  SectionHeader,
} from "@/components/layout";
import { AppText, Card } from "@/components/ui";
import { MARKET_PAIRS } from "@/data/mock";
import {
  AlertRow,
  PairRow,
  PairRowSkeleton,
  useRatesStatus,
} from "@/features/markets";
import { useAlerts } from "@/store/AlertsProvider";

/** Markets (screens 17–20): indicative rates with 24h trends, and your price alerts. */
export default function MarketsScreen() {
  const { alerts, removeAlert } = useAlerts();
  const { isLoading, isOnline, updatedAt, refresh } = useRatesStatus();
  const updatedText = updatedAt
    ? updatedAt.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  return (
    <ScreenContainer hasTabBar>
      <ScreenHeader eyebrow="Watch the" title="Markets" />
      <View className="mt-2 flex-row items-center justify-between">
        <AppText tone="secondary">
          {isLoading
            ? "Getting latest rates…"
            : updatedText
              ? `Updated ${updatedText}`
              : "Indicative rates"}
        </AppText>
        {isOnline && !isLoading ? (
          <AppText
            tone="accent"
            weight="medium"
            onPress={refresh}
            accessibilityRole="button"
          >
            Refresh
          </AppText>
        ) : null}
      </View>
      {!isOnline ? (
        <NoticeBox
          className="mt-3"
          message={`You're offline. These are the last saved rates${updatedText ? ` from ${updatedText}` : ""} and may be out of date.`}
        />
      ) : null}

      <Card className="mt-5 py-1">
        {isLoading
          ? MARKET_PAIRS.map((pair, index) => (
              <PairRowSkeleton key={pair.id} showDivider={index > 0} />
            ))
          : MARKET_PAIRS.map((pair, index) => (
              <PairRow
                key={pair.id}
                pair={pair}
                showDivider={index > 0}
                onPress={() =>
                  router.push({
                    pathname: "/markets/[pair]",
                    params: { pair: pair.id },
                  })
                }
              />
            ))}
      </Card>

      <Card className="mt-3">
        <SectionHeader title="Price alerts" />
        {alerts.length === 0 ? (
          <AppText variant="small" tone="secondary" className="mt-2">
            Open a rate and tap Set alert to hear when it hits your price.
          </AppText>
        ) : (
          <View className="mt-1">
            {alerts.map((alert, index) => (
              <AlertRow
                key={alert.id}
                alert={alert}
                showDivider={index > 0}
                onRemove={() => removeAlert(alert.id)}
              />
            ))}
          </View>
        )}
      </Card>

      <AppText variant="caption" tone="faint" className="mt-4 text-center">
        Rates are indicative and can change when you convert or send.
      </AppText>
    </ScreenContainer>
  );
}
