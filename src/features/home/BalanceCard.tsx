import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { Pressable, View } from "react-native";

import { AppText } from "@/components/ui";
import { balanceGradient, colors } from "@/theme";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";

type BalanceCardProps = {
  totalInUsdt: number;
  totalInCedis: number;
  usdtRate: number;
};

const HIDDEN = "••••••";

/** The big green card: total balance in USDT, cedi value, rate and a hide/show eye. */
export function BalanceCard({ totalInUsdt, totalInCedis, usdtRate }: BalanceCardProps) {
  const [isHidden, setIsHidden] = useState(false);

  return (
    <LinearGradient
      colors={balanceGradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ borderRadius: 28, borderWidth: 1, borderColor: colors.border }}
    >
      <View className="p-5">
        <AppText variant="small" tone="muted">
          Total balance
        </AppText>

        <View className="mt-1 flex-row items-baseline">
          <AppText variant="display" numeric>
            {isHidden ? HIDDEN : formatAmount(totalInUsdt)}
          </AppText>
          <AppText variant="heading" tone="accent" className="ml-2">
            USDT
          </AppText>
        </View>

        <AppText tone="muted" numeric className="mt-1">
          ≈ {isHidden ? `GH₵ ${HIDDEN}` : formatCedis(totalInCedis)}
        </AppText>

        <View className="mt-4 flex-row items-center justify-between">
          <View className="flex-row items-center gap-1.5 rounded-full bg-black/20 px-3 py-1.5">
            <Ionicons name="trending-up" size={13} color={colors["text-primary"]} />
            <AppText variant="caption" numeric>
              1 USDT = {formatCedis(usdtRate)}
            </AppText>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isHidden ? "Show balance" : "Hide balance"}
            onPress={() => setIsHidden((v) => !v)}
            hitSlop={12}
          >
            <Ionicons name={isHidden ? "eye-off-outline" : "eye-outline"} size={20} color={colors["text-muted"]} />
          </Pressable>
        </View>
      </View>
    </LinearGradient>
  );
}
