import { Pressable, View } from "react-native";

import { AppText, Avatar } from "@/components/ui";
import type { Contact } from "@/types/wallet";
import { cn } from "@/utils/cn";

type ContactRowProps = {
  contact: Contact;
  isSelected: boolean;
  onPress: () => void;
};

/** One person in the contact list: avatar, name, @username, and a radio. Selected rows get a lime outline. */
export function ContactRow({ contact, isSelected, onPress }: ContactRowProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected: isSelected }}
      accessibilityLabel={contact.name}
      onPress={onPress}
      className={cn(
        "flex-row items-center gap-3 rounded-tile border px-3 py-3",
        isSelected ? "border-lime bg-olive/40" : "border-transparent active:bg-card-raised",
      )}
    >
      <Avatar name={contact.name} size={46} />
      <View className="flex-1">
        <AppText weight="semibold">{contact.name}</AppText>
        <AppText variant="small" tone="secondary">
          @{contact.username} · Kora Coin
        </AppText>
      </View>
      <View
        className={cn(
          "h-6 w-6 items-center justify-center rounded-full border-2",
          isSelected ? "border-lime" : "border-border-strong",
        )}
      >
        {isSelected ? <View className="h-3 w-3 rounded-full bg-lime" /> : null}
      </View>
    </Pressable>
  );
}
