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

const typeIcon: Record<TransactionType, IconName> = {
  sent: "arrow-up",
  received: "arrow-down",
  converted: "swap-horizontal",
  deposit: "add",
  "cash-out": "business-outline",
};

const OUTGOING: TransactionType[] = ["sent", "cash-out"];

type TransactionRowProps = {
  transaction: Transaction;
  onPress?: () => void;
  /** Draws a thin line above the row (all rows except the first in a list). */
  showDivider?: boolean;
};

/** One line in a transaction list: icon disc, name, date, amount and status. */
export function TransactionRow({ transaction, onPress, showDivider }: TransactionRowProps) {
  const icon = typeIcon[transaction.type];
  const isOutgoing = OUTGOING.includes(transaction.type);
  const unit = ASSETS[transaction.asset].unit || "GH₵";

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className={cn("flex-row items-center gap-3 py-3.5 active:opacity-70", showDivider && "border-t border-border")}
    >
      <View className="h-11 w-11 items-center justify-center rounded-full bg-surface">
        <Ionicons name={icon} size={18} color={colors.forest} />
      </View>

      <View className="flex-1">
        <AppText weight="semibold" numberOfLines={1}>
          {transaction.title}
        </AppText>
        <AppText variant="caption" tone="muted" className="mt-0.5">
          {formatRelativeDate(transaction.createdAt)}
        </AppText>
      </View>

      <View className="items-end gap-1">
        <AppText numeric weight="semibold" tone={isOutgoing ? "ink" : "success"}>
          {formatSignedAmount(transaction.amount, unit, isOutgoing)}
        </AppText>
        <StatusChip status={transaction.status} />
      </View>
    </Pressable>
  );
}
