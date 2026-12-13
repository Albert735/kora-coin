import { Pressable, View } from "react-native";

import { Appear } from "@/components/motion";
import { AppText, IconCircle, type IconName } from "@/components/ui";

export type AssetAction = { id: string; label: string; icon: IconName; onPress: () => void };

/** Row of round buttons under the balance: Send, Receive, Convert… */
export function AssetActions({ actions }: { actions: AssetAction[] }) {
  return (
    <View className="flex-row justify-around">
      {actions.map((action, index) => (
        <Appear key={action.id} delay={250 + index * 60} distance={10}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={action.label}
            onPress={action.onPress}
            className="items-center gap-2 active:opacity-60"
          >
            <IconCircle icon={action.icon} size={54} className="border border-border-strong" />
            <AppText variant="small">{action.label}</AppText>
          </Pressable>
        </Appear>
      ))}
    </View>
  );
}
