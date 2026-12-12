import { Pressable, View } from "react-native";

import { AppText, IconCircle, type IconName } from "@/components/ui";

export type HomeAction = "send" | "receive" | "add-money" | "cash-out";

const ACTIONS: { id: HomeAction; title: string; subtitle: string; icon: IconName }[] = [
  { id: "send", title: "Send", subtitle: "To anyone on Kora Coin", icon: "arrow-up-outline" },
  { id: "receive", title: "Receive", subtitle: "Your QR or number", icon: "arrow-down-outline" },
  { id: "add-money", title: "Add money", subtitle: "From Mobile Money", icon: "add-outline" },
  { id: "cash-out", title: "Cash out", subtitle: "To your MoMo wallet", icon: "business-outline" },
];

/** 2 × 2 grid of action tiles: icon circle, title and a short hint. */
export function ActionTiles({ onPress }: { onPress?: (action: HomeAction) => void }) {
  return (
    <View className="flex-row flex-wrap justify-between gap-y-3">
      {ACTIONS.map((action) => (
        <Pressable
          key={action.id}
          accessibilityRole="button"
          accessibilityLabel={action.title}
          onPress={() => onPress?.(action.id)}
          className="w-[48.5%] rounded-tile border border-border bg-card-raised p-4 active:bg-card"
        >
          <IconCircle icon={action.icon} size={38} />
          <AppText weight="semibold" className="mt-6">
            {action.title}
          </AppText>
          <AppText variant="caption" tone="secondary" className="mt-0.5" numberOfLines={1}>
            {action.subtitle}
          </AppText>
        </Pressable>
      ))}
    </View>
  );
}
