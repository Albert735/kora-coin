import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";

import { AppText } from "@/components/ui";
import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";

type VerifiedNameProps = {
  name: string;
  isVerified: boolean;
  size?: number;
  className?: string;
};

/** A person's legal name with a lime check when their Ghana Card is verified. */
export function VerifiedName({ name, isVerified, size = 15, className }: VerifiedNameProps) {
  const { colors } = useTheme();
  return (
    <View className={cn("flex-row items-center gap-1.5", className)}>
      <AppText weight="semibold" numberOfLines={1} style={{ fontSize: size, lineHeight: size * 1.35 }} className="flex-shrink">
        {name}
      </AppText>
      {isVerified ? (
        <Ionicons name="checkmark-circle" size={size + 1} color={colors.accent} accessibilityLabel="Verified" />
      ) : null}
    </View>
  );
}
