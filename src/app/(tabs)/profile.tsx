import Constants from "expo-constants";
import { router } from "expo-router";

import { ScreenContainer, ScreenHeader } from "@/components/layout";
import { AppText } from "@/components/ui";
import { ACCOUNT_LIMITS, ProfileSummaryCard, ResetDemoCard, SettingsGroup, SettingsRow } from "@/features/profile";
import { useWallet } from "@/hooks/useWallet";
import { useSession } from "@/store/SessionProvider";
import { useSettings } from "@/store/SettingsProvider";
import { formatCedis } from "@/utils/formatCurrency";

/** Profile (screen 45): who you are, then account, security, preferences and help. */
export default function ProfileScreen() {
  const { user } = useWallet();
  const { kycStatus, hasPin } = useSession();
  const { lockOnOpen, notifyMoney, notifyPriceAlerts } = useSettings();
  const fullName = `${user.firstName} ${user.lastName}`;
  const isVerified = kycStatus === "approved";
  const limits = isVerified ? ACCOUNT_LIMITS.verified : ACCOUNT_LIMITS.unverified;
  const notificationsOn = [notifyMoney, notifyPriceAlerts].filter(Boolean).length;

  return (
    <ScreenContainer hasTabBar>
      <ScreenHeader eyebrow="Your" title="Profile" />

      <ProfileSummaryCard
        name={fullName}
        username={user.username}
        phone={user.phone}
        isVerified={isVerified}
        onPress={() => router.push("/settings/personal-information")}
      />

      <SettingsGroup title="Account">
        <SettingsRow
          icon="person-outline"
          title="Personal information"
          subtitle="Name, number, email, Ghana Card"
          onPress={() => router.push("/settings/personal-information")}
        />
        <SettingsRow
          icon="speedometer-outline"
          title="Limits"
          subtitle={`${formatCedis(limits.daily)} a day`}
          onPress={() => router.push("/settings/limits")}
        />
      </SettingsGroup>

      <SettingsGroup title="Security">
        <SettingsRow
          icon="shield-checkmark-outline"
          title="Security"
          subtitle={!hasPin ? "Create a PIN to lock the app" : lockOnOpen ? "PIN required to open the app" : "App lock is off"}
          tone={hasPin && lockOnOpen ? "default" : "accent"}
          onPress={() => router.push("/settings/security")}
        />
        <SettingsRow icon="keypad-outline" title={hasPin ? "Change PIN" : "Create PIN"} onPress={() => router.push("/settings/change-pin")} />
      </SettingsGroup>

      <SettingsGroup title="Preferences">
        <SettingsRow
          icon="notifications-outline"
          title="Notifications and display"
          subtitle={`${notificationsOn} of 2 alerts on · Appearance`}
          onPress={() => router.push("/settings/preferences")}
        />
      </SettingsGroup>

      <SettingsGroup title="Support">
        <SettingsRow
          icon="help-buoy-outline"
          title="Help and support"
          subtitle="Answers, contact us, report a scam"
          onPress={() => router.push("/settings/help")}
        />
      </SettingsGroup>

      <ResetDemoCard />

      <AppText variant="caption" tone="faint" className="mt-5 text-center">
        Kora Coin {Constants.expoConfig?.version ?? ""} · Test funds only
      </AppText>
    </ScreenContainer>
  );
}
