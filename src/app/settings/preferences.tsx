import { ScreenContainer, TopBar } from "@/components/layout";
import { AppText, Toggle } from "@/components/ui";
import { AppearanceCard, SettingsGroup, SettingsRow } from "@/features/profile";
import { useSettings } from "@/store/SettingsProvider";

/** Notifications and display (screen 48). Choices are saved on the phone. */
export default function PreferencesScreen() {
  const { notifyMoney, notifyPriceAlerts, notifyNews, hideBalances, updateSettings } = useSettings();

  return (
    <ScreenContainer>
      <TopBar title="Notifications and display" />

      <SettingsGroup title="Notifications">
        <SettingsRow
          icon="swap-vertical-outline"
          title="Money in and out"
          subtitle="Transfers, deposits, cash outs"
          right={<Toggle label="Money in and out" value={notifyMoney} onChange={(v) => updateSettings({ notifyMoney: v })} />}
        />
        <SettingsRow
          icon="trending-up-outline"
          title="Price alerts"
          subtitle="When a rate hits your price"
          right={
            <Toggle label="Price alerts" value={notifyPriceAlerts} onChange={(v) => updateSettings({ notifyPriceAlerts: v })} />
          }
        />
        <SettingsRow
          icon="shield-outline"
          title="Security"
          subtitle="New sign-ins and PIN changes. Always on"
          right={<Toggle label="Security notifications" value disabled onChange={() => {}} />}
        />
        <SettingsRow
          icon="megaphone-outline"
          title="News and offers"
          subtitle="Now and then, never spam"
          right={<Toggle label="News and offers" value={notifyNews} onChange={(v) => updateSettings({ notifyNews: v })} />}
        />
      </SettingsGroup>

      <SettingsGroup title="Privacy">
        <SettingsRow
          icon="eye-off-outline"
          title="Hide balances"
          subtitle="Home opens with amounts hidden. Tap the eye to show them"
          right={<Toggle label="Hide balances" value={hideBalances} onChange={(v) => updateSettings({ hideBalances: v })} />}
        />
      </SettingsGroup>

      <AppearanceCard className="mt-5" />

      <AppText variant="caption" tone="faint" className="mt-4 text-center">
        Demo: notifications aren't sent yet. Your choices are saved for when they are.
      </AppText>
    </ScreenContainer>
  );
}
