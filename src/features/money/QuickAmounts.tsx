import { View } from "react-native";

import { Chip } from "@/components/ui";

const AMOUNTS = [50, 100, 200, 500];

/** GH₵ 50 · 100 · 200 · 500 shortcuts. */
export function QuickAmounts({
  onSelect,
}: {
  onSelect: (amount: string) => void;
}) {
  return (
    <View className="flex-row gap-2">
      {AMOUNTS.map((amount) => (
        <Chip
          key={amount}
          compact
          className="flex-1"
          label={`GH₵ ${amount}`}
          onPress={() => onSelect(String(amount))}
        />
      ))}
    </View>
  );
}
