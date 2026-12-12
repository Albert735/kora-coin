import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { Pressable, View } from "react-native";

import { AppText, Card, TicketDivider } from "@/components/ui";
import { useTheme } from "@/theme";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";

type BalanceCardProps = {
  totalInUsdt: number;
  totalInCedis: number;
  usdtRate: number;
  /** Money in and out this month, in USDT. */
  monthIn: number;
  monthOut: number;
  monthName: string;
};

const HIDDEN = "••••";

/** Ticket-style card: total balance up top, money in and out this month below the notched line. */
export function BalanceCard({ totalInUsdt, totalInCedis, usdtRate, monthIn, monthOut, monthName }: BalanceCardProps) {
  const { colors } = useTheme();
  const [isHidden, setIsHidden] = useState(false);

  return (
    <Card className="p-5">
      <View className="flex-row items-center justify-between">
        <AppText variant="small" tone="secondary">
          Total balance
        </AppText>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isHidden ? "Show balance" : "Hide balance"}
          onPress={() => setIsHidden((v) => !v)}
          hitSlop={12}
        >
          <Ionicons name={isHidden ? "eye-off-outline" : "eye-outline"} size={19} color={colors["text-secondary"]} />
        </Pressable>
      </View>

      <View className="mt-1 flex-row items-end">
        <AppText variant="amount" numeric>
          {isHidden ? HIDDEN : formatAmount(totalInUsdt)}
        </AppText>
        <AppText variant="amount-sm" tone="secondary" className="mb-2.5 ml-2">
          USDT
        </AppText>
      </View>

      <View className="flex-row items-center justify-between">
        <AppText tone="secondary" numeric>
          ≈ {isHidden ? `GH₵ ${HIDDEN}` : formatCedis(totalInCedis)}
        </AppText>
        <AppText variant="caption" tone="secondary" numeric>
          1 USDT = {formatCedis(usdtRate)}
        </AppText>
      </View>

      <TicketDivider className="-mx-5 my-5" />

      <View className="flex-row">
        <View className="flex-1">
          <View className="flex-row items-center gap-1.5">
            <Ionicons name="arrow-down-outline" size={14} color={colors["text-secondary"]} />
            <AppText variant="caption" tone="secondary">
              In · {monthName}
            </AppText>
          </View>
          <AppText variant="amount-sm" numeric className="mt-1">
            +{formatAmount(monthIn)}
          </AppText>
        </View>
        <View className="mx-3 w-px bg-border-strong" />
        <View className="flex-1 pl-2">
          <View className="flex-row items-center gap-1.5">
            <Ionicons name="arrow-up-outline" size={14} color={colors["text-secondary"]} />
            <AppText variant="caption" tone="secondary">
              Out · {monthName}
            </AppText>
          </View>
          <AppText variant="amount-sm" numeric className="mt-1">
            −{formatAmount(monthOut)}
          </AppText>
        </View>
      </View>
    </Card>
  );
}
