import { View } from "react-native";

import { cn } from "@/utils/cn";

/** Grey placeholder bar shown while content loads. Size it with className (e.g. "h-4 w-40"). */
export function Skeleton({ className }: { className?: string }) {
  return <View className={cn("h-4 rounded-full bg-surface-raised", className)} />;
}
