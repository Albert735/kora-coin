import { router, useLocalSearchParams } from "expo-router";
import { Share, View } from "react-native";

import { ScreenContainer } from "@/components/layout";
import { AppButton, AppText } from "@/components/ui";
import { TransactionReceipt } from "@/components/wallet";
import { MOMO_NETWORKS } from "@/data/mock";
import { SuccessBadge } from "@/features/send";
import { useWallet } from "@/hooks/useWallet";
import { shareReceipt } from "@/utils/receipt";

/** Cash out, step 4 (screen 41): done, with the receipt. */
export default function CashOutDoneScreen() {
  const { transactionId } = useLocalSearchParams<{ transactionId: string }>();
  const { getTransaction, rates } = useWallet();
  const tx = getTransaction(transactionId);

  if (!tx || !tx.momo) return null;

  const goHome = () => {
    router.dismissAll();
    router.navigate("/");
  };

  return (
    <ScreenContainer
      footer={
        <View className="gap-3">
          <AppButton title="Share receipt" variant="secondary" icon="share-outline" onPress={() => shareReceipt(tx, Share)} />
          <AppButton title="Done" onPress={goHome} />
        </View>
      }
    >
      <View className="mt-8">
        <SuccessBadge />
      </View>
      <View className="mt-8">
        <TransactionReceipt tx={tx} rates={rates} />
      </View>
      <AppText variant="small" tone="secondary" className="mt-4 text-center">
        You'll get an SMS from {MOMO_NETWORKS[tx.momo.network].name} when it lands.
      </AppText>
    </ScreenContainer>
  );
}
