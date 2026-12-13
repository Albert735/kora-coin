import { router } from "expo-router";
import { useCallback, useState } from "react";
import { View } from "react-native";

import { ScreenContainer, StepTitle, TopBar } from "@/components/layout";
import { AppButton } from "@/components/ui";

import { isSameName, OwnWalletNotice, toWalletParams } from "@/features/money";
import { MomoRecipientForm } from "@/features/send";
import { useWallet } from "@/hooks/useWallet";
import type { MomoRecipient } from "@/types/wallet";

/** Add money, step 1 (screen 36): which of your Mobile Money wallets to pay from. */
export default function AddMoneyWalletScreen() {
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
          onPress={() => wallet && router.push({ pathname: "/add-money/amount", params: toWalletParams(wallet) })}
        />
      }
    >
      <TopBar title="Add money" />
      <StepTitle title="Pay from Mobile Money" subtitle="Top up from a MoMo wallet in your name. It arrives in seconds." className="mt-6" />

      <View className="mt-8">
        <MomoRecipientForm
          initialPhone={user.localPhone}
          onChange={onWalletChange}
          label="Your Mobile Money number"
          hint="Your number from sign-up is filled in."
          ownWallet={{ phone: user.localPhone, name: fullName }}
        />
      </View>

      {wallet ? <OwnWalletNotice className="mt-4" registeredName={wallet.registeredName} yourName={fullName} flow="add" /> : null}
    </ScreenContainer>
  );
}
