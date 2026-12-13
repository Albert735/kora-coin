import { View } from "react-native";

import { AppText, IconCircle } from "@/components/ui";
import { MOMO_NETWORKS } from "@/data/mock";
import type { MomoRecipient } from "@/types/wallet";
import { maskPhone } from "@/utils/phone";

/** "MTN MoMo · +233 24 ••• 4567" pill at the top of the amount screens. */
export function WalletPill({ wallet }: { wallet: MomoRecipient }) {
  return (
    <View className="flex-row items-center gap-2 self-center rounded-full border border-border-strong bg-card py-1.5 pl-1.5 pr-4">
      <IconCircle icon="phone-portrait-outline" size={30} />
      <AppText variant="small" weight="medium">
        {MOMO_NETWORKS[wallet.network].name} · {maskPhone(wallet.phone)}
      </AppText>
    </View>
  );
}
