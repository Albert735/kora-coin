import { View } from "react-native";

import { AppText, IconButton, type IconName } from "@/components/ui";

export type QuickAction = "send" | "receive" | "add-money" | "cash-out";

const ACTIONS: { id: QuickAction; label: string; icon: IconName }[] = [
  { id: "send", label: "Send", icon: "arrow-up" },
  { id: "receive", label: "Receive", icon: "arrow-down" },
  { id: "add-money", label: "Add Money", icon: "add" },
  { id: "cash-out", label: "Cash Out", icon: "business-outline" },
];

/** The four round shortcuts under the balance card. Send is lime: the main action. */
export function QuickActions({ onPress }: { onPress?: (action: QuickAction) => void }) {
  return (
    <View className="flex-row justify-between px-1">
      {ACTIONS.map((action) => (
        <View key={action.id} className="w-20 items-center">
          <IconButton
            icon={action.icon}
            label={action.label}
            size={56}
            tone={action.id === "send" ? "lime" : "sage"}
            onPress={() => onPress?.(action.id)}
          />
          <AppText variant="caption" weight="semibold" className="mt-2">
            {action.label}
          </AppText>
        </View>
      ))}
    </View>
  );
}
