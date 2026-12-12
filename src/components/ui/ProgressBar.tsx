import { View } from "react-native";

import { cn } from "@/utils/cn";

/** Thin track with a lime fill. `progress` is 0 to 1. */
export function ProgressBar({ progress, className }: { progress: number; className?: string }) {
  const percent = `${Math.round(Math.max(0, Math.min(1, progress)) * 100)}%` as const;
  return (
    <View className={cn("h-1.5 overflow-hidden rounded-full bg-card-raised", className)}>
      <View className="h-full rounded-full bg-lime" style={{ width: percent }} />
    </View>
  );
}
