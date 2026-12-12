import { View } from "react-native";

import { AppText } from "./AppText";
import { cn } from "@/utils/cn";

export type DetailRow = {
  label: string;
  value: string;
  /** Color of the value: "accent" for "Free", "success" for "Completed". */
  tone?: "primary" | "secondary" | "accent" | "success" | "warning";
  /** Monospace-style figures for references. */
  numeric?: boolean;
};

/** Label on the left, value on the right, one per line. Used in review and receipt tickets. */
export function DetailRows({ rows, className }: { rows: DetailRow[]; className?: string }) {
  return (
    <View className={cn("gap-3.5", className)}>
      {rows.map((row) => (
        <View key={row.label} className="flex-row items-center justify-between gap-4">
          <AppText tone="secondary">{row.label}</AppText>
          <AppText weight="medium" tone={row.tone ?? "primary"} numeric={row.numeric} className="flex-shrink text-right">
            {row.value}
          </AppText>
        </View>
      ))}
    </View>
  );
}
