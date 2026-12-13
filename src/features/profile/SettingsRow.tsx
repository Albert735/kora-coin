import Ionicons from "@expo/vector-icons/Ionicons";
import type { ReactNode } from "react";
import { Pressable, View } from "react-native";

import { AppText, IconCircle, type IconName } from "@/components/ui";
import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";

type SettingsRowProps = {
  icon?: IconName;
  title: string;
  subtitle?: string;
  /** Shown on the right instead of the chevron, e.g. a Toggle, a chip or a value. */
  right?: ReactNode;
  /** Makes the row tappable and shows a chevron (unless `right` is given). */
  onPress?: () => void;
  showDivider?: boolean;
  /** Orange title and icon, for things like "Report a scam". */
  tone?: "default" | "accent";
};

/** One line in a settings list: icon, title, optional subtitle, and a chevron, toggle or value on the right. */
export function SettingsRow({ icon, title, subtitle, right, onPress, showDivider, tone = "default" }: SettingsRowProps) {
  const { colors } = useTheme();
  const content = (
    <>
      {icon ? <IconCircle icon={icon} size={38} color={tone === "accent" ? colors.accent : undefined} /> : null}
      <View className="min-w-0 flex-1">
        <AppText weight="medium" tone={tone === "accent" ? "accent" : "primary"}>
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="small" tone="secondary" className="mt-0.5">
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {right ?? (onPress ? <Ionicons name="chevron-forward" size={18} color={colors["text-faint"]} /> : null)}
    </>
  );

  const className = cn("flex-row items-center gap-3 py-3.5", showDivider && "border-t border-border");
  if (!onPress) return <View className={className}>{content}</View>;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={title} onPress={onPress} className={cn(className, "active:opacity-70")}>
      {content}
    </Pressable>
  );
}
