import { router } from "expo-router";
import { useCallback, useState } from "react";
import { View } from "react-native";

import { ScreenContainer, StepTitle, TopBar } from "@/components/layout";
import { AppButton } from "@/components/ui";
import { isSameName, OwnWalletNotice, toWalletParams } from "@/features/money";
import { MomoRecipientForm } from "@/features/send";
import { useWallet } from "@/hooks/useWallet";
import type { MomoRecipient } from "@/types/wallet";

/** Cash out, step 1 (screen 39): which of your Mobile Money wallets to send to. */
export default function CashOutWalletScreen() {
  const { user } = useWallet();
  const fullName = `${user.firstName} ${user.lastName}`;
  const [wallet, setWallet] = useState<MomoRecipient | null>(null);
  const onWalletChange = useCallback((value: MomoRecipient | null) => setWallet(value), []);

  const isOwn = !!wallet && isSameName(wallet.registeredName, fullName);

  return (
    <ScreenContainer
      footer={
        <AppButton
          title="Continue"
          disabled={!isOwn}
          onPress={() => wallet && router.push({ pathname: "/cash-out/amount", params: toWalletParams(wallet) })}
        />
      }
    >
      <TopBar title="Cash out" />
      <StepTitle title="Cash out to Mobile Money" subtitle="Move money to a MoMo wallet in your name. It usually arrives in minutes." className="mt-6" />

      <View className="mt-8">
        <MomoRecipientForm
          initialPhone={user.localPhone}
          onChange={onWalletChange}
          label="Your Mobile Money number"
          hint="Cash outs only go to a wallet registered in your name."
          ownWallet={{ phone: user.localPhone, name: fullName }}
        />
      </View>

      {wallet ? <OwnWalletNotice className="mt-4" registeredName={wallet.registeredName} yourName={fullName} flow="cash-out" /> : null}
    </ScreenContainer>
  );
}
