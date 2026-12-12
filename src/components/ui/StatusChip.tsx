import type { TransactionStatus } from "@/types/wallet";

import { AppText } from "./AppText";

const statusStyles: Record<TransactionStatus, { tone: "success" | "warning" | "error"; label: string }> = {
  completed: { tone: "success", label: "Completed" },
  pending: { tone: "warning", label: "Pending" },
  failed: { tone: "error", label: "Failed" },
};

/** Status as colored text: Completed (green), Pending (amber), Failed (red). */
export function StatusChip({ status, className }: { status: TransactionStatus; className?: string }) {
  const s = statusStyles[status];
  return (
    <AppText variant="caption" tone={s.tone} className={className}>
      {s.label}
    </AppText>
  );
}
