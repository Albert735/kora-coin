import { router } from "expo-router";
import { View } from "react-native";

import { ScreenContainer, ScreenHeader, SectionHeader } from "@/components/layout";
import { AppText, Card } from "@/components/ui";
import { MARKET_PAIRS } from "@/data/mock";
import { AlertRow, PairRow } from "@/features/markets";
import { useAlerts } from "@/store/AlertsProvider";

/** Markets (screens 17–20): indicative rates with 24h trends, and your price alerts. */
export default function MarketsScreen() {
  const { alerts, removeAlert } = useAlerts();

  return (
    <ScreenContainer hasTabBar>
      <ScreenHeader eyebrow="Watch the" title="Markets" />
      <AppText tone="secondary" className="mt-2">
        Indicative rates, updated through the day.
      </AppText>

      <Card className="mt-5 py-1">
        {MARKET_PAIRS.map((pair, index) => (
          <PairRow
            key={pair.id}
            pair={pair}
            showDivider={index > 0}
            onPress={() => router.push({ pathname: "/markets/[pair]", params: { pair: pair.id } })}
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
              <AlertRow key={alert.id} alert={alert} showDivider={index > 0} onRemove={() => removeAlert(alert.id)} />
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
