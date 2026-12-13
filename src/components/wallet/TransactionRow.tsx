import { Pressable, View } from "react-native";

import { ASSETS } from "@/data/mock";
import type { Transaction, TransactionType } from "@/types/wallet";
import { cn } from "@/utils/cn";
import { formatSignedAmount } from "@/utils/formatCurrency";
import { formatRelativeDate } from "@/utils/formatDate";

import { AppText } from "../ui/AppText";
import { Avatar } from "../ui/Avatar";
import { IconCircle, type IconName } from "../ui/IconButton";
import { StatusChip } from "../ui/StatusChip";

const typeIcon: Record<TransactionType, IconName> = {
  sent: "arrow-up-outline",
  "sent-momo": "phone-portrait-outline",
  received: "arrow-down-outline",
  converted: "swap-horizontal-outline",
  deposit: "add-outline",
  "cash-out": "business-outline",
};

const typeLabel: Record<TransactionType, string> = {
  sent: "Transfer",
  "sent-momo": "Mobile Money",
  received: "Received",
  converted: "Convert",
  deposit: "Deposit",
  "cash-out": "Cash out",
};

/** People get an avatar; deposits, cash outs and conversions get an icon. */
const PERSON_TYPES: TransactionType[] = ["sent", "received"];
const OUTGOING: TransactionType[] = ["sent", "sent-momo", "cash-out"];

type TransactionRowProps = {
  transaction: Transaction;
  onPress?: () => void;
  className?: string;
};

/** One line in a transaction list: avatar or icon, name, type and time, amount and status. */
export function TransactionRow({ transaction, onPress, className }: TransactionRowProps) {
  const isOutgoing = OUTGOING.includes(transaction.type);
  const unit = ASSETS[transaction.asset].unit || "GH₵";

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className={cn("flex-row items-center gap-3 py-3 active:opacity-70", className)}
    >
      {PERSON_TYPES.includes(transaction.type) ? (
        <Avatar name={transaction.title} size={44} />
      ) : (
        <IconCircle icon={typeIcon[transaction.type]} size={44} />
      )}

      <View className="min-w-0 flex-1">
        <AppText weight="medium" numberOfLines={1}>
          {transaction.title}
        </AppText>
        <AppText variant="small" tone="secondary" className="mt-0.5" numberOfLines={1}>
          {typeLabel[transaction.type]} · {formatRelativeDate(transaction.createdAt)}
        </AppText>
      </View>

      <View className="flex-shrink-0 items-end">
        <AppText numeric weight="medium" tone="primary" numberOfLines={1}>
          {transaction.type === "converted" && transaction.toAsset
            ? formatSignedAmount(transaction.toAmount ?? 0, ASSETS[transaction.toAsset].unit || "GH₵", false, ASSETS[transaction.toAsset].decimals)
            : formatSignedAmount(transaction.amount, unit, isOutgoing, ASSETS[transaction.asset].decimals)}
        </AppText>
        <StatusChip status={transaction.status} className="mt-0.5" />
      </View>
    </Pressable>
  );
}
