import { Pressable, View } from "react-native";

import { AppText, Avatar } from "@/components/ui";
import type { Contact } from "@/types/wallet";

type RecipientPillProps = {
  recipient: Contact;
  onChange?: () => void;
};

/** "Ama Mensah · @ama.mensah  Change" pill at the top of the amount screen. */
export function RecipientPill({ recipient, onChange }: RecipientPillProps) {
  return (
    <View className="flex-row items-center gap-2 self-center rounded-full border border-border-strong bg-card py-1.5 pl-1.5 pr-4">
      <Avatar name={recipient.name} size={30} />
      <AppText variant="small" weight="medium">
        {recipient.name} · @{recipient.username}
      </AppText>
      {onChange ? (
        <Pressable accessibilityRole="button" onPress={onChange} hitSlop={8}>
          <AppText variant="small" tone="accent" weight="semibold" className="ml-1">
            Change
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}
