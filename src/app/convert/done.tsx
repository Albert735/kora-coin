import { router, useLocalSearchParams } from "expo-router";
import { View } from "react-native";

import { ScreenContainer } from "@/components/layout";
import { AppButton, AppText } from "@/components/ui";
import { TransactionReceipt } from "@/components/wallet";
import { SuccessBadge } from "@/features/send";
import { useWallet } from "@/hooks/useWallet";

/** Convert, step 3 (screen 35): done, with the receipt. */
export default function ConvertDoneScreen() {
  const { transactionId } = useLocalSearchParams<{ transactionId: string }>();
  const { getTransaction, rates } = useWallet();
  const tx = getTransaction(transactionId);

  if (!tx) return null;

  const goHome = () => {
    router.dismissAll();
    router.navigate("/");
  };

  return (
    <ScreenContainer
      footer={
        <View className="gap-3">
          <AppButton title="Convert again" variant="secondary" onPress={() => router.replace("/convert")} />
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
        Both balances are updated.
      </AppText>
    </ScreenContainer>
  );
}
