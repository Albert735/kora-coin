import { router, useLocalSearchParams } from "expo-router";
import { Share, View } from "react-native";

import { EmptyState } from "@/components/feedback";
import { ScreenContainer, TopBar } from "@/components/layout";
import { AppButton } from "@/components/ui";
import { TransactionReceipt } from "@/components/wallet";
import { toRecipientParams } from "@/features/send";
import { useWallet } from "@/hooks/useWallet";
import { shareReceipt } from "@/utils/receipt";

/** Transaction details (screen 44): the receipt, with Share and Send again. */
export default function TransactionDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTransaction, rates } = useWallet();
  const tx = getTransaction(id);

  if (!tx) {
    return (
      <ScreenContainer>
        <TopBar title="Transaction" />
        <EmptyState className="mt-20" icon="alert-circle-outline" title="Transaction not found" />
      </ScreenContainer>
    );
  }

  const recipient =
    tx.type === "sent" && tx.counterparty
      ? toRecipientParams({ kind: "kora", contact: tx.counterparty })
      : tx.type === "sent-momo" && tx.momo
        ? toRecipientParams({ kind: "momo", wallet: tx.momo })
        : null;

  return (
    <ScreenContainer
      footer={
        <View className="gap-3">
          <AppButton title="Share receipt" variant="secondary" icon="share-outline" onPress={() => shareReceipt(tx, Share)} />
          {recipient ? (
            <AppButton
              title={`Send to ${tx.title.split(" ")[0]} again`}
              onPress={() => router.push({ pathname: "/send/amount", params: recipient })}
            />
          ) : null}
        </View>
      }
    >
      <TopBar title="Transaction" />
      <View className="mt-5">
        <TransactionReceipt tx={tx} rates={rates} />
      </View>
    </ScreenContainer>
  );
}
