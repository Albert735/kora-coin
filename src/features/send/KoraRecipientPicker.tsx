import { useMemo, useState } from "react";
import { View } from "react-native";

import { EmptyState, NoticeBox } from "@/components/feedback";
import { SectionHeader } from "@/components/layout";
import { AppButton, AppText, Card, TextField } from "@/components/ui";
import { MOCK_CONTACTS, RECENT_CONTACT_IDS } from "@/data/mock";
import type { Contact } from "@/types/wallet";
import { formatInternationalPhone } from "@/utils/phone";

import { ContactRow } from "./ContactRow";
import { RecentContacts } from "./RecentContacts";
import { searchKoraUsers } from "./searchKoraUsers";

type KoraRecipientPickerProps = {
  selected: Contact | null;
  onSelect: (contact: Contact) => void;
  /** "Send to their Mobile Money instead" when a number has no Kora Coin account. */
  onSendToMomo: (phone: string) => void;
};

/** Find a Kora Coin user: your contacts by any text, everyone else by full number or exact @username only. */
export function KoraRecipientPicker({ selected, onSelect, onSendToMomo }: KoraRecipientPickerProps) {
  const [query, setQuery] = useState("");
  const result = useMemo(() => searchKoraUsers(query), [query]);

  const recent = RECENT_CONTACT_IDS.map((id) => MOCK_CONTACTS.find((c) => c.id === id)).filter((c): c is Contact => !!c);
  const isSearching = query.trim().length > 0;

  return (
    <View>
      <TextField
        icon="search"
        value={query}
        onChangeText={setQuery}
        placeholder="Name, @username or phone"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        hint="People not in your contacts: use their full number or exact @username."
      />

      {result.looksLikeStaff ? (
        <NoticeBox
          className="mt-4"
          message="Kora Coin staff will never ask you to send money, and there's no Kora Coin support account to pay."
        />
      ) : null}

      {!isSearching ? (
        <View className="mt-6">
          <RecentContacts contacts={recent} selectedId={selected?.id} onSelect={onSelect} />
        </View>
      ) : null}

      {result.exactMatch ? (
        <Card className="mt-6 px-2 pt-4">
          <SectionHeader title="Found on Kora Coin" className="px-2" />
          <AppText variant="small" tone="secondary" className="mb-1 px-2">
            Check this is the person you mean. The name comes from their Ghana Card.
          </AppText>
          <ContactRow
            contact={result.exactMatch}
            isSelected={selected?.id === result.exactMatch.id}
            onPress={() => onSelect(result.exactMatch!)}
            tag={result.exactMatch.isVerified ? "Not in your contacts" : "Not in your contacts · Identity not verified"}
          />
        </Card>
      ) : null}

      {result.phoneWithNoAccount ? (
        <Card className="mt-6">
          <AppText weight="semibold">No Kora Coin account on {formatInternationalPhone(result.phoneWithNoAccount)}</AppText>
          <AppText variant="small" tone="secondary" className="mt-1">
            You can still send cedis to their Mobile Money wallet.
          </AppText>
          <AppButton
            title="Send to Mobile Money"
            variant="secondary"
            icon="phone-portrait-outline"
            className="mt-4"
            onPress={() => onSendToMomo(result.phoneWithNoAccount!)}
          />
        </Card>
      ) : null}

      {!result.phoneWithNoAccount ? (
        <Card className="mt-6 px-2 pt-4">
          <SectionHeader title={isSearching ? "In your contacts" : "Your contacts on Kora Coin"} className="px-2" />
          <View className="mt-2 gap-1 pb-1">
            {result.contacts.length === 0 ? (
              <EmptyState
                icon="search-outline"
                title="No contacts match"
                message={result.exactMatch ? "But we found someone above." : "Try their full phone number or exact @username."}
              />
            ) : (
              result.contacts.map((contact) => (
                <ContactRow
                  key={contact.id}
                  contact={contact}
                  isSelected={contact.id === selected?.id}
                  onPress={() => onSelect(contact)}
                />
              ))
            )}
          </View>
        </Card>
      ) : null}
    </View>
  );
}
