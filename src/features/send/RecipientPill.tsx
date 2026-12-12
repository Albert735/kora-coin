import { Pressable, View } from "react-native";

import { AppText, Avatar, IconCircle } from "@/components/ui";

type RecipientPillProps = {
  name: string;
  /** e.g. "@ama.mensah" or "MTN MoMo". */
  detail: string;
  /** Mobile Money recipients show a phone icon instead of initials. */
  isMomo?: boolean;
  onChange?: () => void;
};

/** "Ama Mensah · @ama.mensah  Change" pill at the top of the amount screen. */
export function RecipientPill({ name, detail, isMomo, onChange }: RecipientPillProps) {
  return (
    <View className="flex-row items-center gap-2 self-center rounded-full border border-border-strong bg-card py-1.5 pl-1.5 pr-4">
      {isMomo ? <IconCircle icon="phone-portrait-outline" size={30} /> : <Avatar name={name} size={30} />}
      <AppText variant="small" weight="medium" numberOfLines={1} className="flex-shrink">
        {name} · {detail}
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
