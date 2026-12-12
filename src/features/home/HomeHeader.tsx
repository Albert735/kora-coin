import { IconButton } from "@/components/ui";
import { ScreenHeader } from "@/components/layout";

type HomeHeaderProps = {
  firstName: string;
  onNotificationsPress?: () => void;
};

/** "Akwaaba Kofi, here's your / MONEY" with the notifications button. */
export function HomeHeader({ firstName, onNotificationsPress }: HomeHeaderProps) {
  return (
    <ScreenHeader
      eyebrow={`Akwaaba ${firstName}, here's your`}
      title="Money"
      action={<IconButton icon="notifications-outline" label="Notifications" onPress={onNotificationsPress} />}
    />
  );
}
