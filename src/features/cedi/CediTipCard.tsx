import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, View } from "react-native";

import { AppText } from "@/components/ui";
import { AssetIcon } from "@/components/wallet";
import { useTheme } from "@/theme";

type CediTipCardProps = { onOpen: () => void; onDismiss: () => void };

/** One-time Home card explaining the cedi wallet. Tap to learn more, × to hide it for good. */
export function CediTipCard({ onOpen, onDismiss }: CediTipCardProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Why a cedi wallet? Learn how it works"
      onPress={onOpen}
      className="flex-row items-center gap-3 rounded-card border border-signal/40 bg-signal-soft p-4 active:opacity-80"
    >
      <AssetIcon code="GHS" size={36} />
      <View className="min-w-0 flex-1">
        <AppText weight="medium">Your cedi wallet</AppText>
        <AppText variant="small" tone="secondary" className="mt-0.5">
          The stop between MoMo and your dollars.{" "}
          <AppText variant="small" tone="accent" weight="medium">
            How it works
          </AppText>
        </AppText>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Hide this tip"
        onPress={onDismiss}
        hitSlop={12}
      >
        <Ionicons name="close" size={18} color={colors["text-secondary"]} />
      </Pressable>
    </Pressable>
  );
}
