import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, View } from "react-native";

import { ASSETS } from "@/data/mock";
import { colors } from "@/theme";
import type { Transaction, TransactionType } from "@/types/wallet";
import { cn } from "@/utils/cn";
import { formatSignedAmount } from "@/utils/formatCurrency";
import { formatRelativeDate } from "@/utils/formatDate";

import type { IconName } from "../ui/IconButton";
import { AppText } from "../ui/AppText";
import { StatusChip } from "../ui/StatusChip";

const typeIcon: Record<TransactionType, { icon: IconName; color: string; background: string }> = {
  sent: { icon: "arrow-up", color: colors.primary, background: "bg-surface-raised" },
  received: { icon: "arrow-down", color: colors.success, background: "bg-success/15" },
  converted: { icon: "swap-horizontal", color: colors.primary, background: "bg-surface-raised" },
  deposit: { icon: "add", color: colors.warning, background: "bg-warning/15" },
  "cash-out": { icon: "business-outline", color: colors.primary, background: "bg-surface-raised" },
};

const OUTGOING: TransactionType[] = ["sent", "cash-out"];

type TransactionRowProps = {
  transaction: Transaction;
  onPress?: () => void;
  /** Draws a thin line above the row (all rows except the first in a list). */
  showDivider?: boolean;
};

/** One line in a transaction list: icon, name, date, amount and status. */
export function TransactionRow({ transaction, onPress, showDivider }: TransactionRowProps) {
  const { icon, color, background } = typeIcon[transaction.type];
  const isOutgoing = OUTGOING.includes(transaction.type);
  const unit = ASSETS[transaction.asset].unit || "GH₵";

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className={cn("flex-row items-center gap-3 px-4 py-3.5 active:bg-surface-raised", showDivider && "border-t border-border")}
    >
      <View className={cn("h-10 w-10 items-center justify-center rounded-full", background)}>
        <Ionicons name={icon} size={18} color={color} />
      </View>

      <View className="flex-1">
        <AppText className="font-semibold" numberOfLines={1}>
          {transaction.title}
        </AppText>
        <AppText variant="caption" tone="muted" className="mt-0.5">
          {formatRelativeDate(transaction.createdAt)}
        </AppText>
      </View>

      <View className="items-end gap-1">
        <AppText numeric tone={isOutgoing ? "primary" : "success"} className="font-bold">
          {formatSignedAmount(transaction.amount, unit, isOutgoing)}
        </AppText>
        <StatusChip status={transaction.status} />
      </View>
    </Pressable>
  );
}
