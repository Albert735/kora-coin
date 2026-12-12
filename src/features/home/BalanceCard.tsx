import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { Pressable, View } from "react-native";

import { AppText, TicketDivider } from "@/components/ui";
import { balanceGradient as g } from "@/theme";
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
const FILL = { position: "absolute", top: 0, left: 0, right: 0, bottom: 0 } as const;

/**
 * Ticket-style card on a soft copper-grey-blue gradient (same in light and dark mode):
 * total balance up top, money in and out this month below the notched line.
 */
export function BalanceCard({ totalInUsdt, totalInCedis, usdtRate, monthIn, monthOut, monthName }: BalanceCardProps) {
  const [isHidden, setIsHidden] = useState(false);
  const text = { color: g.text };
  const muted = { color: g.textMuted };

  return (
    <View className="overflow-hidden rounded-card border border-border-strong p-5">
      {/* Layered gradients blend like a mesh: copper bottom-left, grey middle, steel blue top-right */}
      <LinearGradient colors={g.base} start={{ x: 0, y: 1 }} end={{ x: 1, y: 0 }} style={FILL} pointerEvents="none" />
      <LinearGradient colors={g.warm} start={{ x: 0, y: 0.9 }} end={{ x: 0.6, y: 0.35 }} style={FILL} pointerEvents="none" />
      <LinearGradient colors={g.deep} start={{ x: 1, y: 1 }} end={{ x: 0.45, y: 0.45 }} style={FILL} pointerEvents="none" />
      <LinearGradient colors={g.light} start={{ x: 0.4, y: 0 }} end={{ x: 0.5, y: 0.65 }} style={FILL} pointerEvents="none" />

      <View className="flex-row items-center justify-between">
        <AppText variant="small" style={muted}>
          Total balance
        </AppText>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isHidden ? "Show balance" : "Hide balance"}
          onPress={() => setIsHidden((v) => !v)}
          hitSlop={12}
        >
          <Ionicons name={isHidden ? "eye-off-outline" : "eye-outline"} size={19} color={g.textMuted} />
        </Pressable>
      </View>

      <View className="mt-1 flex-row items-end">
        <AppText variant="amount" numeric style={text}>
          {isHidden ? HIDDEN : formatAmount(totalInUsdt)}
        </AppText>
        <AppText variant="amount-sm" className="mb-2.5 ml-2" style={muted}>
          USDT
        </AppText>
      </View>

      <View className="flex-row items-center justify-between">
        <AppText numeric style={muted}>
          ≈ {isHidden ? `GH₵ ${HIDDEN}` : formatCedis(totalInCedis)}
        </AppText>
        <AppText variant="caption" numeric style={muted}>
          1 USDT = {formatCedis(usdtRate)}
        </AppText>
      </View>

      <TicketDivider className="-mx-5 my-5" lineColor={g.line} />

      <View className="flex-row">
        <View className="flex-1">
          <View className="flex-row items-center gap-1.5">
            <Ionicons name="arrow-down-outline" size={14} color={g.textMuted} />
            <AppText variant="caption" style={muted}>
              In · {monthName}
            </AppText>
          </View>
          <AppText variant="amount-sm" numeric className="mt-1" style={text}>
            +{formatAmount(monthIn)}
          </AppText>
        </View>
        <View className="mx-3 w-px" style={{ backgroundColor: "rgba(255,255,255,0.3)" }} />
        <View className="flex-1 pl-2">
          <View className="flex-row items-center gap-1.5">
            <Ionicons name="arrow-up-outline" size={14} color={g.textMuted} />
            <AppText variant="caption" style={muted}>
              Out · {monthName}
            </AppText>
          </View>
          <AppText variant="amount-sm" numeric className="mt-1" style={text}>
            −{formatAmount(monthOut)}
          </AppText>
        </View>
      </View>
    </View>
  );
}
