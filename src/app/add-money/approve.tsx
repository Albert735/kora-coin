import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Share, View } from "react-native";

import { ErrorState } from "@/components/feedback";
import { ScreenContainer } from "@/components/layout";
import { AppButton, AppText } from "@/components/ui";
import { TransactionReceipt } from "@/components/wallet";
import { MomoPrompt } from "@/features/money";
import { SuccessBadge } from "@/features/send";
import { useWallet } from "@/hooks/useWallet";
import { formatCedis } from "@/utils/formatCurrency";
import { shareReceipt } from "@/utils/receipt";

/** Demo: the MoMo prompt "approves" after this many seconds. */
const APPROVE_AFTER_SECONDS = 6;

/** Add money, step 3 (screen 38): approve the MoMo prompt, then the receipt. */
export default function AddMoneyApproveScreen() {
  const { transactionId } = useLocalSearchParams<{ transactionId: string }>();
  const { getTransaction, finishDeposit, rates } = useWallet();
  const tx = getTransaction(transactionId);
  const [secondsLeft, setSecondsLeft] = useState(APPROVE_AFTER_SECONDS);

  const isPending = tx?.status === "pending";

  useEffect(() => {
    if (!isPending) return;
    if (secondsLeft <= 0) {
      finishDeposit(transactionId, true);
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [isPending, secondsLeft, finishDeposit, transactionId]);

  if (!tx || !tx.momo) return null;

  const goHome = () => {
    router.dismissAll();
    router.navigate("/");
  };

  if (tx.status === "pending") {
    return (
      <ScreenContainer
        footer={<AppButton title="Cancel" variant="secondary" onPress={() => finishDeposit(tx.id, false)} />}
      >
        <View className="mt-10">
          <MomoPrompt
            network={tx.momo.network}
            phone={tx.momo.phone}
            amountText={formatCedis(tx.paidCedis ?? 0)}
            secondsLeft={secondsLeft}
          />
        </View>
      </ScreenContainer>
    );
  }

  if (tx.status === "failed") {
    return (
      <ScreenContainer
        footer={
          <View className="gap-3">
            <AppButton title="Try again" onPress={() => router.replace({ pathname: "/add-money" })} />
            <AppButton title="Back to Home" variant="secondary" onPress={goHome} />
          </View>
        }
      >
        <ErrorState className="mt-20" title="Top-up cancelled" />
        <AppText tone="secondary" className="text-center">
          Nothing was taken from your Mobile Money wallet.
        </AppText>
      </ScreenContainer>
    );
  }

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
        It's in your wallet and ready to use.
      </AppText>
    </ScreenContainer>
  );
}
