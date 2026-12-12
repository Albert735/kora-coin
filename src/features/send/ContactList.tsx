import { View } from "react-native";

import { EmptyState } from "@/components/feedback";
import { SectionHeader } from "@/components/layout";
import { Card } from "@/components/ui";
import type { Contact } from "@/types/wallet";

import { ContactRow } from "./ContactRow";

type ContactListProps = {
  contacts: Contact[];
  selectedId?: string;
  onSelect: (contact: Contact) => void;
  /** Shown in the empty state when a search finds nobody. */
  query?: string;
};

/** "On Kora Coin" card listing people you can send to. */
export function ContactList({ contacts, selectedId, onSelect, query }: ContactListProps) {
  return (
    <Card className="px-2 pt-4">
      <SectionHeader title="On Kora Coin" className="px-2" />
      <View className="mt-2 gap-1 pb-1">
        {contacts.length === 0 ? (
          <EmptyState
            icon="search-outline"
            title="No one found"
            message={query ? `Nobody on Kora Coin matches "${query}".` : "Your contacts will show here."}
          />
        ) : (
          contacts.map((contact) => (
            <ContactRow
              key={contact.id}
              contact={contact}
              isSelected={contact.id === selectedId}
              onPress={() => onSelect(contact)}
            />
          ))
        )}
      </View>
    </Card>
  );
}
