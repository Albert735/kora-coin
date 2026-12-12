import { router, useLocalSearchParams } from "expo-router";
import { Share, View } from "react-native";

import { ScreenContainer } from "@/components/layout";
import { AppButton, AppText } from "@/components/ui";
import { TransactionReceipt } from "@/components/wallet";
import { MOMO_NETWORKS } from "@/data/mock";
import { SuccessBadge } from "@/features/send";
import { useWallet } from "@/hooks/useWallet";
import { shareReceipt } from "@/utils/receipt";

/** Send, step 4 (screen 28): money sent, with a receipt. */
export default function SendSuccessScreen() {
  const { transactionId } = useLocalSearchParams<{ transactionId: string }>();
  const { getTransaction, rates } = useWallet();
  const tx = getTransaction(transactionId);

  if (!tx) return null;

  const firstName = tx.title.split(" ")[0];
  const networkName = tx.momo ? MOMO_NETWORKS[tx.momo.network].name : "";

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
        {tx.momo ? `${firstName} will get an SMS from ${networkName}.` : `${firstName} can use it straight away.`}
      </AppText>
    </ScreenContainer>
  );
}
