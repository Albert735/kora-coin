import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";

import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";

import { AppText } from "../ui/AppText";

type NoticeBoxProps = {
  message: string;
  /** "warning" is the brown box with an amber icon; "info" is a dark box with an orange icon. */
  tone?: "warning" | "info";
  className?: string;
};

/** Short boxed note, e.g. "Transfers can't be reversed. Check the name before you send." */
export function NoticeBox({ message, tone = "warning", className }: NoticeBoxProps) {
  const { colors } = useTheme();
  const isWarning = tone === "warning";
  return (
    <View
      className={cn(
        "flex-row items-start gap-3 rounded-tile border border-border p-4",
        isWarning ? "bg-warning-surface" : "bg-card",
        className,
      )}
    >
      <Ionicons
        name={isWarning ? "alert-circle-outline" : "information-circle-outline"}
        size={20}
        color={isWarning ? colors.warning : colors.accent}
      />
      <AppText variant="small" className="flex-1">
        {message}
      </AppText>
    </View>
  );
}
