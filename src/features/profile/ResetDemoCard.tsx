import { SectionHeader } from "@/components/layout";
import { AppButton, AppText, Card } from "@/components/ui";
import { useSession } from "@/store/SessionProvider";
import { useAlerts } from "@/store/AlertsProvider";
import { useWalletStore } from "@/store/WalletProvider";

/** Profile → Reset demo: wipes the saved session and PIN and goes back to Welcome, to replay onboarding. */
export function ResetDemoCard() {
  const { resetDemo } = useSession();
  const { resetWallet } = useWalletStore();
  const { clearAlerts } = useAlerts();
  return (
    <Card>
      <SectionHeader title="Demo" />
      <AppText variant="small" tone="secondary" className="mt-1">
        Start again from the Welcome screen. Clears your name, phone number, PIN, transfers and price alerts, and puts the balances back.
      </AppText>
      <AppButton title="Reset demo" variant="secondary" icon="refresh-outline" className="mt-4" onPress={async () => {
          await resetWallet();
          await clearAlerts();
          await resetDemo();
        }} />
    </Card>
  );
}
