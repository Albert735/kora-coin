import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, View } from "react-native";

import { AppText, IconCircle } from "@/components/ui";
import { MARKET_PAIRS } from "@/data/mock";
import type { PriceAlert } from "@/store/AlertsProvider";
import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";
import { formatPairPrice, pairLabel } from "@/utils/formatPrice";

type AlertRowProps = {
  alert: PriceAlert;
  onRemove: () => void;
  showDivider?: boolean;
};

/** "BTC / GH₵ · above GH₵ 1,700,000", with a remove button. Shows "Reached" if the price is already past it. */
export function AlertRow({ alert, onRemove, showDivider }: AlertRowProps) {
  const { colors } = useTheme();
  const pair = MARKET_PAIRS.find((p) => p.id === alert.pair);
  if (!pair) return null;
  const reached = alert.direction === "above" ? pair.price >= alert.price : pair.price <= alert.price;

  return (
    <View className={cn("flex-row items-center gap-3 py-3", showDivider && "border-t border-border")}>
      <IconCircle icon={alert.direction === "above" ? "trending-up" : "trending-down"} size={40} />
      <View className="flex-1">
        <AppText weight="medium">{pairLabel(pair)}</AppText>
        <AppText variant="small" tone="secondary" numeric>
          {alert.direction === "above" ? "Goes above" : "Drops below"} {formatPairPrice(pair, alert.price)}
        </AppText>
        {reached ? (
          <AppText variant="caption" tone="accent" className="mt-0.5">
            Reached
          </AppText>
        ) : null}
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel="Remove alert" onPress={onRemove} hitSlop={10}>
        <Ionicons name="close" size={20} color={colors["text-secondary"]} />
      </Pressable>
    </View>
  );
}
