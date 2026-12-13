import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import { Pressable, View } from "react-native";

import { useCountUp } from "@/components/motion";
import { AppText, TicketDivider } from "@/components/ui";
import { useSettings } from "@/store/SettingsProvider";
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
const FILL = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
} as const;

/**
 * Ticket-style card on a layered gradient (same in light and dark mode, see BALANCE_CARD_STYLE):
 * total balance up top, money in and out this month below the notched line.
 */
export function BalanceCard({
  totalInUsdt,
  totalInCedis,
  usdtRate,
  monthIn,
  monthOut,
  monthName,
}: BalanceCardProps) {
  const { hideBalances } = useSettings();
  const [isHidden, setIsHidden] = useState(hideBalances);
  // Totals count up when Home opens and whenever they change.
  const usdtShown = useCountUp(totalInUsdt);
  const cedisShown = useCountUp(totalInCedis);
  // Follow the "Hide balances" setting when it changes.
  useEffect(() => setIsHidden(hideBalances), [hideBalances]);
  const text = { color: g.text };
  const muted = { color: g.textMuted };

  return (
    <View className="overflow-hidden rounded-card border border-border-strong p-5">
      {/* Layered gradients; the colors come from balanceGradient in src/theme/colors.js */}
      <LinearGradient
        colors={g.base}
        start={g.baseFromBottom ? { x: 0, y: 1 } : { x: 0, y: 0 }}
        end={g.baseFromBottom ? { x: 1, y: 0 } : { x: 1, y: 1 }}
        style={FILL}
        pointerEvents="none"
      />
      <LinearGradient
        colors={g.warm}
        locations={[0, g.warmReach]}
        start={g.warmFromBottom ? { x: 0, y: 1 } : { x: 0, y: 0 }}
        end={g.warmFromBottom ? { x: 1, y: 0 } : { x: 1, y: 1 }}
        style={FILL}
        pointerEvents="none"
      />
      <LinearGradient
        colors={g.deep}
        locations={[0, g.deepReach]}
        start={{ x: 1, y: 1 }}
        end={{ x: 0, y: 0 }}
        style={FILL}
        pointerEvents="none"
      />
      <LinearGradient
        colors={g.light}
        locations={[0, 0.6]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={FILL}
        pointerEvents="none"
      />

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
          <Ionicons
            name={isHidden ? "eye-off-outline" : "eye-outline"}
            size={19}
            color={g.textMuted}
          />
        </Pressable>
      </View>

      <View className="mt-1 flex-row items-end">
        <AppText variant="amount" numeric style={text}>
          {isHidden ? HIDDEN : formatAmount(usdtShown)}
        </AppText>
        <AppText variant="amount-sm" className="mb-2.5 ml-2" style={muted}>
          USDT
        </AppText>
      </View>

      <View className="flex-row items-center justify-between">
        <AppText numeric style={muted}>
          ≈ {isHidden ? `GH₵ ${HIDDEN}` : formatCedis(cedisShown)}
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
        <View
          className="mx-3 w-px"
          style={{ backgroundColor: "rgba(255,255,255,0.3)" }}
        />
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
