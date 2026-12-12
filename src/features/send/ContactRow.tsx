import { Pressable, View } from "react-native";

import { AppText, Avatar } from "@/components/ui";
import type { Contact } from "@/types/wallet";
import { cn } from "@/utils/cn";
import { maskPhone } from "@/utils/phone";

import { VerifiedName } from "./VerifiedName";

type ContactRowProps = {
  contact: Contact;
  isSelected: boolean;
  onPress: () => void;
  /** Extra tag under the name, e.g. "Not in your contacts". */
  tag?: string;
};

/**
 * One person you can send to: avatar, verified legal name, @username and masked number, and a radio.
 * Selected rows get an orange outline.
 */
export function ContactRow({ contact, isSelected, onPress, tag }: ContactRowProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected: isSelected }}
      accessibilityLabel={contact.name}
      onPress={onPress}
      className={cn(
        "flex-row items-center gap-3 rounded-tile border px-3 py-3",
        isSelected ? "border-signal bg-signal-soft" : "border-transparent active:bg-card-raised",
      )}
    >
      <Avatar name={contact.name} size={46} />
      <View className="flex-1">
        <VerifiedName name={contact.name} isVerified={contact.isVerified} />
        <AppText variant="small" tone="secondary" numberOfLines={1}>
          @{contact.username} · {maskPhone(contact.phone)}
        </AppText>
        {tag ? (
          <AppText variant="caption" tone="warning" className="mt-0.5">
            {tag}
          </AppText>
        ) : null}
      </View>
      <View
        className={cn(
          "h-6 w-6 items-center justify-center rounded-full border-2",
          isSelected ? "border-signal" : "border-border-strong",
        )}
      >
        {isSelected ? <View className="h-3 w-3 rounded-full bg-signal" /> : null}
      </View>
    </Pressable>
  );
}
