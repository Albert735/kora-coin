import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, View } from "react-native";

import { AppText, BottomSheet } from "@/components/ui";
import { AssetIcon } from "@/components/wallet";
import { ASSET_ORDER, ASSETS } from "@/data/mock";
import { useTheme } from "@/theme";
import type { AssetCode, Balances } from "@/types/wallet";
import { cn } from "@/utils/cn";
import { formatAmount, formatCedis } from "@/utils/formatCurrency";

const NAMES: Record<AssetCode, string> = { GHS: "Ghana Cedi", USDT: "Tether", BTC: "Bitcoin" };

type AssetPickerSheetProps = {
  visible: boolean;
  title: string;
  selected: AssetCode;
  balances: Balances;
  onSelect: (asset: AssetCode) => void;
  onClose: () => void;
};

/** Screen 33: bottom sheet listing GH₵, USDT and BTC with your balance in each. */
export function AssetPickerSheet({ visible, title, selected, balances, onSelect, onClose }: AssetPickerSheetProps) {
  const { colors } = useTheme();
  return (
    <BottomSheet visible={visible} onClose={onClose} title={title}>
      <View className="gap-1 pb-2">
        {ASSET_ORDER.map((code) => {
          const isSelected = code === selected;
          return (
            <Pressable
              key={code}
              accessibilityRole="radio"
              accessibilityState={{ selected: isSelected }}
              onPress={() => {
                onSelect(code);
                onClose();
              }}
              className={cn("flex-row items-center gap-3 rounded-tile border px-3 py-3", isSelected ? "border-signal bg-signal-soft" : "border-transparent active:bg-card-raised")}
            >
              <AssetIcon code={code} size={40} />
              <View className="flex-1">
                <AppText weight="medium">{NAMES[code]}</AppText>
                <AppText variant="small" tone="secondary" numeric>
                  {code === "GHS" ? formatCedis(balances[code]) : `${formatAmount(balances[code], ASSETS[code].decimals)} ${ASSETS[code].unit}`}
                </AppText>
              </View>
              {isSelected ? <Ionicons name="checkmark" size={20} color={colors.accent} /> : null}
            </Pressable>
          );
        })}
      </View>
    </BottomSheet>
  );
}
