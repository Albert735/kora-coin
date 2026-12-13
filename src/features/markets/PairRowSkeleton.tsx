import { View } from "react-native";

import { Skeleton } from "@/components/ui";
import { cn } from "@/utils/cn";

/** Grey stand-in for a PairRow while rates load. */
export function PairRowSkeleton({ showDivider }: { showDivider?: boolean }) {
  return (
    <View className={cn("flex-row items-center gap-3 py-3.5", showDivider && "border-t border-border")}>
      <Skeleton className="h-[42px] w-[42px] rounded-full" />
      <View className="flex-1 gap-2">
        <Skeleton className="h-3.5 w-20" />
        <Skeleton className="h-3 w-24" />
      </View>
      <Skeleton className="h-6 w-[44px] rounded-md" />
      <View className="w-[112px] items-end gap-2">
        <Skeleton className="h-3.5 w-24" />
        <Skeleton className="h-3 w-12" />
      </View>
    </View>
  );
}
