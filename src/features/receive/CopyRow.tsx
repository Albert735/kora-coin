import Ionicons from "@expo/vector-icons/Ionicons";
import * as Clipboard from "expo-clipboard";
import { useEffect, useState } from "react";
import { Pressable, View } from "react-native";

import { AppText } from "@/components/ui";
import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";

type CopyRowProps = {
  label: string;
  value: string;
  /** What actually goes on the clipboard, if different from what's shown. */
  copyValue?: string;
  showDivider?: boolean;
};

/** "Username  @kofi.asante  [copy]". Tapping copies the value and shows "Copied" for a moment. */
export function CopyRow({ label, value, copyValue, showDivider }: CopyRowProps) {
  const { colors } = useTheme();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Copy ${label}`}
      onPress={() => {
        Clipboard.setStringAsync(copyValue ?? value).catch(() => {});
        setCopied(true);
      }}
      className={cn("flex-row items-center justify-between py-3.5 active:opacity-60", showDivider && "border-t border-border")}
    >
      <View>
        <AppText variant="small" tone="secondary">
          {label}
        </AppText>
        <AppText weight="medium" className="mt-0.5" numeric>
          {value}
        </AppText>
      </View>
      <View className="flex-row items-center gap-1.5">
        {copied ? (
          <AppText variant="small" tone="accent">
            Copied
          </AppText>
        ) : null}
        <Ionicons name={copied ? "checkmark" : "copy-outline"} size={18} color={copied ? colors.accent : colors["text-secondary"]} />
      </View>
    </Pressable>
  );
}
