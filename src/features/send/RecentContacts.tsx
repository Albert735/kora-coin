import { Pressable, ScrollView, View } from "react-native";

import { AppText, Avatar } from "@/components/ui";
import type { Contact } from "@/types/wallet";
import { cn } from "@/utils/cn";

type RecentContactsProps = {
  contacts: Contact[];
  selectedId?: string;
  onSelect: (contact: Contact) => void;
};

/** Horizontal row of recent people: avatar with first name. The selected one gets an orange ring. */
export function RecentContacts({ contacts, selectedId, onSelect }: RecentContactsProps) {
  return (
    <View>
      <AppText variant="caption" tone="secondary" >
        Recent
      </AppText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-screen mt-3" contentContainerClassName="gap-4 px-screen">
        {contacts.map((contact) => {
          const isSelected = contact.id === selectedId;
          return (
            <Pressable
              key={contact.id}
              accessibilityRole="button"
              accessibilityLabel={`Send to ${contact.name}`}
              onPress={() => onSelect(contact)}
              className="items-center"
            >
              <View className={cn("rounded-full border-2 p-0.5", isSelected ? "border-signal" : "border-transparent")}>
                <Avatar name={contact.name} size={58} />
              </View>
              <AppText variant="small" tone={isSelected ? "primary" : "secondary"} className="mt-1.5">
                {contact.name.split(" ")[0]}
              </AppText>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
