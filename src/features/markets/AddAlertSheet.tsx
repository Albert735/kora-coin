import { useEffect, useState } from "react";
import { View } from "react-native";

import { AppButton, AppText, BottomSheet, SegmentedControl, TextField } from "@/components/ui";
import type { MarketPair } from "@/data/mock";
import { formatPairPrice, pairLabel } from "@/utils/formatPrice";

type AddAlertSheetProps = {
  visible: boolean;
  pair: MarketPair;
  onClose: () => void;
  onSave: (direction: "above" | "below", price: number) => void;
};

/** Screen 21: "Alert me when BTC / GH₵ goes above / drops below [price]". */
export function AddAlertSheet({ visible, pair, onClose, onSave }: AddAlertSheetProps) {
  const [direction, setDirection] = useState<"above" | "below">("above");
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (!visible) return;
    setDirection("above");
    // Start 5% away from today's price.
    setTyped((pair.price * 1.05).toFixed(2));
  }, [visible, pair.price]);

  useEffect(() => {
    if (!visible) return;
    setTyped((pair.price * (direction === "above" ? 1.05 : 0.95)).toFixed(2));
  }, [direction, visible, pair.price]);

  const price = Number.parseFloat(typed);
  const isValid = Number.isFinite(price) && price > 0 && (direction === "above" ? price > pair.price : price < pair.price);

  return (
    <BottomSheet visible={visible} onClose={onClose} title="New price alert">
      <AppText variant="small" tone="secondary" className="text-center" numeric>
        {pairLabel(pair)} is {formatPairPrice(pair, pair.price)} now
      </AppText>
      <View className="mt-5">
        <SegmentedControl
          value={direction}
          onChange={setDirection}
          options={[
            { value: "above", label: "Goes above" },
            { value: "below", label: "Drops below" },
          ]}
        />
      </View>
      <TextField
        className="mt-4"
        icon={direction === "above" ? "trending-up" : "trending-down"}
        value={typed}
        onChangeText={(t) => setTyped(t.replace(/[^0-9.]/g, "").replace(/(\..*)\./g, "$1"))}
        keyboardType="decimal-pad"
        error={
          typed && !isValid
            ? direction === "above"
              ? "Pick a price above today's"
              : "Pick a price below today's"
            : undefined
        }
        hint={`In ${pair.quote === "GHS" ? "GH₵" : "US dollars"}`}
      />
      <AppButton
        className="mb-2 mt-5"
        title="Save alert"
        disabled={!isValid}
        onPress={() => {
          onSave(direction, price);
          onClose();
        }}
      />
    </BottomSheet>
  );
}
