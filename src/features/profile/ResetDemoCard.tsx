import { SectionHeader } from "@/components/layout";
import { AppButton, AppText, Card } from "@/components/ui";
import { useAlerts } from "@/store/AlertsProvider";
import { useNotificationsStore } from "@/store/NotificationsProvider";
import { useSession } from "@/store/SessionProvider";
import { useSettings } from "@/store/SettingsProvider";
import { useWalletStore } from "@/store/WalletProvider";

/** Profile → Reset demo: wipes everything saved on the phone and goes back to Welcome, to replay onboarding. */
export function ResetDemoCard() {
  const { resetDemo } = useSession();
  const { resetWallet } = useWalletStore();
  const { clearAlerts } = useAlerts();
  const { resetSettings } = useSettings();
  const { clearNotifications } = useNotificationsStore();
  return (
    <Card className="mt-5">
      <SectionHeader title="Demo" />
      <AppText variant="small" tone="secondary" className="mt-1">
        Start again from the Welcome screen. Clears your name, phone number, PIN, transfers, price alerts, notifications and settings, and
        puts the balances back.
      </AppText>
      <AppButton
        title="Reset demo"
        variant="secondary"
        icon="refresh-outline"
        className="mt-4"
        onPress={async () => {
          await resetWallet();
          await clearAlerts();
          await resetSettings();
          await clearNotifications();
          await resetDemo();
        }}
      />
    </Card>
  );
}
