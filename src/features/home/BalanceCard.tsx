import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import { Pressable, useWindowDimensions, View } from "react-native";

import { Appear, useChangeFlash, useCountUp } from "@/components/motion";
import { AppText, TicketDivider } from "@/components/ui";
import { useSettings } from "@/store/SettingsProvider";
import { balanceGradient as g } from "@/theme";
import type { Balances } from "@/types/wallet";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";

import { CurrencySwitch } from "./CurrencySwitch";
import { HoldingsRow } from "./HoldingsRow";

type BalanceCardProps = {
  totalInUsdt: number;
  totalInCedis: number;
  usdtRate: number;
  /** Money in and out this month, in USDT. */
  monthIn: number;
  monthOut: number;
  monthName: string;
  /** Each asset's balance, shown under the total. */
  balances: Balances;
  /** How much each balance went up or down today. */
  changeToday: Balances;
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
 * total value of everything up top (in USDT or cedis, picked with the switch and saved), what it's
 * made of (cedis, USDT, BTC) under it, and money in and out this month below the notched line.
 */
export function BalanceCard({
  totalInUsdt,
  totalInCedis,
  usdtRate,
  monthIn,
  monthOut,
  monthName,
  balances,
  changeToday,
}: BalanceCardProps) {
  const { hideBalances, balanceCurrency, updateSettings } = useSettings();
  const inCedis = balanceCurrency === "GHS";
  const { width } = useWindowDimensions();
  // Fit the big number on one line: room = card width minus the unit label, sized off the final
  // amount (not the counting one) so the size doesn't jump while it counts up.
  const finalText = formatAmount(inCedis ? totalInCedis : totalInUsdt);
  const room = width - 40 - 40 - (inCedis ? 62 : 78);
  const amountSize = Math.min(60, Math.floor(room / (finalText.length * 0.58)));
  const [isHidden, setIsHidden] = useState(hideBalances);
  // Totals count up when Home opens and whenever they change.
  const usdtShown = useCountUp(totalInUsdt);
  const cedisShown = useCountUp(totalInCedis);
  // Briefly green or red when the total moves (money in, money out, a conversion fee).
  const flash = useChangeFlash(totalInUsdt);
  // Fixed colours: the card looks the same in light and dark mode.
  const flashColor =
    flash === "up" ? "#30C77B" : flash === "down" ? "#FF6B5E" : undefined;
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
        <View className="flex-row items-center gap-3">
          <CurrencySwitch
            value={balanceCurrency}
            onChange={(value) => updateSettings({ balanceCurrency: value })}
          />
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
      </View>

      {/* Re-keyed on the currency so the amount rises in again when it's switched. */}
      <Appear key={balanceCurrency} distance={8}>
        <View className="mt-1 flex-row items-end">
          {inCedis ? (
            <AppText variant="amount-sm" className="mb-2.5 mr-2" style={muted}>
              GH₵
            </AppText>
          ) : null}
          <AppText
            variant="amount"
            numeric
            style={[
              text,
              {
                fontSize: amountSize,
                lineHeight: Math.round(amountSize * 1.13),
              },
              flashColor ? { color: flashColor } : null,
            ]}
          >
            {isHidden ? HIDDEN : formatAmount(inCedis ? cedisShown : usdtShown)}
          </AppText>
          {inCedis ? null : (
            <AppText variant="amount-sm" className="mb-2.5 ml-2" style={muted}>
              USDT
            </AppText>
          )}
        </View>
      </Appear>

      <View className="flex-row items-center justify-between">
        <AppText numeric style={muted}>
          ≈{" "}
          {inCedis
            ? `${isHidden ? HIDDEN : formatAmount(usdtShown)} USDT`
            : isHidden
              ? `GH₵ ${HIDDEN}`
              : formatCedis(cedisShown)}
        </AppText>
        <AppText variant="caption" numeric style={muted}>
          1 USDT = {formatCedis(usdtRate)}
        </AppText>
      </View>

      <HoldingsRow
        balances={balances}
        changeToday={changeToday}
        isHidden={isHidden}
      />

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
            +{formatAmount(inCedis ? monthIn * usdtRate : monthIn)}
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
            −{formatAmount(inCedis ? monthOut * usdtRate : monthOut)}
          </AppText>
        </View>
      </View>
    </View>
  );
}
