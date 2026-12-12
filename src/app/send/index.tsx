import { router } from "expo-router";
import { useMemo, useState } from "react";
import { View } from "react-native";

import { ScreenContainer, TopBar } from "@/components/layout";
import { AppButton, TextField } from "@/components/ui";
import { MOCK_CONTACTS, RECENT_CONTACT_IDS } from "@/data/mock";
import { ContactList, RecentContacts } from "@/features/send";
import type { Contact } from "@/types/wallet";

/** Send, step 1 (screen 23): choose who to send to. */
export default function SelectRecipientScreen() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Contact | null>(null);

  const recent = RECENT_CONTACT_IDS.map((id) => MOCK_CONTACTS.find((c) => c.id === id)).filter(
    (c): c is Contact => !!c,
  );

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^@/, "");
    const digits = q.replace(/\D/g, "").replace(/^(233|0)/, "");
    if (!q) return MOCK_CONTACTS;
    return MOCK_CONTACTS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.username.toLowerCase().includes(q) ||
        (digits.length >= 3 && c.phone.includes(digits)),
    );
  }, [query]);

  const onContinue = () => {
    if (!selected) return;
    router.push({ pathname: "/send/amount", params: { recipientId: selected.id } });
  };

  return (
    <ScreenContainer
      footer={
        <AppButton
          title={selected ? `Continue with ${selected.name.split(" ")[0]}` : "Choose someone"}
          disabled={!selected}
          onPress={onContinue}
        />
      }
    >
      <TopBar title="Send money" />

      <TextField
        icon="search"
        className="mt-5"
        value={query}
        onChangeText={setQuery}
        placeholder="Name, @username or phone"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
      />

      {query ? null : (
        <View className="mt-6">
          <RecentContacts contacts={recent} selectedId={selected?.id} onSelect={setSelected} />
        </View>
      )}

      <View className="mt-6">
        <ContactList contacts={matches} selectedId={selected?.id} onSelect={setSelected} query={query} />
      </View>
    </ScreenContainer>
  );
}
