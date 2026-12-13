import { View } from "react-native";

import { Chip } from "@/components/ui";
import { MOMO_NETWORKS, MOMO_ORDER } from "@/data/mock";
import type { MomoNetwork } from "@/types/wallet";

type NetworkChipsProps = {
  value: MomoNetwork | null;
  onChange: (network: MomoNetwork) => void;
};

/** MTN MoMo · Telecel Cash · AT Money. Picked automatically from the number; tap to correct it. */
export function NetworkChips({ value, onChange }: NetworkChipsProps) {
  return (
    <View className="flex-row gap-2">
      {MOMO_ORDER.map((network) => (
        <Chip
          key={network}
          compact
          className="flex-1"
          label={MOMO_NETWORKS[network].name}
          selected={network === value}
          onPress={() => onChange(network)}
        />
      ))}
    </View>
  );
}
