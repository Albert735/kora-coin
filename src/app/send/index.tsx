import { router } from "expo-router";
import { useCallback, useState } from "react";
import { View } from "react-native";

import { ScreenContainer, TopBar } from "@/components/layout";
import { AppButton, SegmentedControl } from "@/components/ui";
import { KoraRecipientPicker, MomoRecipientForm, toRecipientParams } from "@/features/send";
import type { SendRecipient } from "@/store/WalletProvider";
import type { Contact, MomoRecipient } from "@/types/wallet";

type Destination = "kora" | "momo";

/** Send, step 1 (screen 23): to a Kora Coin user, or to a Mobile Money wallet. */
export default function SelectRecipientScreen() {
  const [destination, setDestination] = useState<Destination>("kora");
  const [contact, setContact] = useState<Contact | null>(null);
  const [wallet, setWallet] = useState<MomoRecipient | null>(null);
  const [momoStartPhone, setMomoStartPhone] = useState("");

  const recipient: SendRecipient | null =
    destination === "kora" ? (contact ? { kind: "kora", contact } : null) : wallet ? { kind: "momo", wallet } : null;

  const onSendToMomo = (phone: string) => {
    setMomoStartPhone(phone);
    setDestination("momo");
  };

  const onWalletChange = useCallback((value: MomoRecipient | null) => setWallet(value), []);

  const firstName = recipient
    ? (recipient.kind === "kora" ? recipient.contact.name : recipient.wallet.registeredName).split(" ")[0]
    : null;

  return (
    <ScreenContainer
      footer={
        <AppButton
          title={firstName ? `Continue with ${firstName}` : destination === "kora" ? "Choose someone" : "Enter a number"}
          disabled={!recipient}
          onPress={() => recipient && router.push({ pathname: "/send/amount", params: toRecipientParams(recipient) })}
        />
      }
    >
      <TopBar title="Send money" />

      <SegmentedControl
        className="mt-5"
        value={destination}
        onChange={setDestination}
        options={[
          { value: "kora", label: "Kora Coin" },
          { value: "momo", label: "Mobile Money" },
        ]}
      />

      <View className="mt-5">
        {destination === "kora" ? (
          <KoraRecipientPicker selected={contact} onSelect={setContact} onSendToMomo={onSendToMomo} />
        ) : (
          <MomoRecipientForm key={momoStartPhone} initialPhone={momoStartPhone} onChange={onWalletChange} />
        )}
      </View>
    </ScreenContainer>
  );
}
