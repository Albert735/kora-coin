import { View } from "react-native";

import type { TransactionStatus } from "@/types/wallet";
import { cn } from "@/utils/cn";

import { AppText } from "./AppText";

const chipStyles: Record<TransactionStatus, { container: string; tone: "success" | "warning" | "error"; label: string }> = {
  completed: { container: "bg-success/10", tone: "success", label: "Completed" },
  pending: { container: "bg-warning/10", tone: "warning", label: "Pending" },
  failed: { container: "bg-error/10", tone: "error", label: "Failed" },
};

/** Small colored pill: Completed, Pending or Failed. */
export function StatusChip({ status, className }: { status: TransactionStatus; className?: string }) {
  const chip = chipStyles[status];
  return (
    <View className={cn("self-end rounded-full px-2 py-0.5", chip.container, className)}>
      <AppText variant="tiny" tone={chip.tone}>
        {chip.label}
      </AppText>
    </View>
  );
}
