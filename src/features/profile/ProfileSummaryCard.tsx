import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, View } from "react-native";

import { AppText, Avatar } from "@/components/ui";
import { useTheme } from "@/theme";

type ProfileSummaryCardProps = {
  name: string;
  username: string;
  phone: string;
  isVerified: boolean;
  onPress: () => void;
};

/** Top of Profile: avatar, verified name, @username and number. Opens Personal information. */
export function ProfileSummaryCard({ name, username, phone, isVerified, onPress }: ProfileSummaryCardProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name}, personal information`}
      onPress={onPress}
      className="mt-5 flex-row items-center gap-4 rounded-card border border-border bg-card p-4 active:opacity-80"
    >
      <Avatar name={name} size={58} />
      <View className="min-w-0 flex-1">
        <View className="flex-row items-center gap-1.5">
          <AppText weight="medium" numberOfLines={1} style={{ fontSize: 18, lineHeight: 24 }}>
            {name}
          </AppText>
          {isVerified ? <Ionicons name="checkmark-circle" size={16} color={colors.success} /> : null}
        </View>
        <AppText variant="small" tone="secondary" numberOfLines={1}>
          @{username} · {phone}
        </AppText>
        <AppText variant="small" tone={isVerified ? "success" : "warning"} className="mt-0.5">
          {isVerified ? "Identity verified" : "Verification in progress"}
        </AppText>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors["text-faint"]} />
    </Pressable>
  );
}
