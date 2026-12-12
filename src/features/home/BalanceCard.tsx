import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { Pressable, View } from "react-native";

import { AppText, Card } from "@/components/ui";
import { colors } from "@/theme";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";

type BalanceCardProps = {
  totalInUsdt: number;
  totalInCedis: number;
  usdtRate: number;
};

const HIDDEN = "••••••";

/** Forest card: total balance in USDT (big lime number), cedi value, rate and a hide/show eye. */
export function BalanceCard({ totalInUsdt, totalInCedis, usdtRate }: BalanceCardProps) {
  const [isHidden, setIsHidden] = useState(false);

  return (
    <Card tone="forest" className="rounded-panel p-6">
      <View className="flex-row items-center justify-between">
        <AppText variant="small" tone="mint" weight="medium">
          Total balance
        </AppText>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isHidden ? "Show balance" : "Hide balance"}
          onPress={() => setIsHidden((v) => !v)}
          hitSlop={12}
        >
          <Ionicons name={isHidden ? "eye-off-outline" : "eye-outline"} size={20} color={colors.mint} />
        </Pressable>
      </View>

      <View className="mt-3 flex-row items-end">
        <AppText variant="display" tone="lime" numeric>
          {isHidden ? HIDDEN : formatAmount(totalInUsdt)}
        </AppText>
        <AppText variant="heading" tone="mint" className="mb-1 ml-2">
          USDT
        </AppText>
      </View>

      <AppText tone="mint" numeric className="mt-2 opacity-80">
        ≈ {isHidden ? `GH₵ ${HIDDEN}` : formatCedis(totalInCedis)}
      </AppText>

      <View className="mt-5 flex-row items-center gap-1.5 self-start rounded-full bg-white/10 px-3 py-1.5">
        <Ionicons name="trending-up" size={13} color={colors.primary} />
        <AppText variant="caption" tone="mint" numeric>
          1 USDT = {formatCedis(usdtRate)}
        </AppText>
      </View>
    </Card>
  );
}
