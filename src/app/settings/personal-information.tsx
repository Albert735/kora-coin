import Ionicons from "@expo/vector-icons/Ionicons";
import * as Clipboard from "expo-clipboard";
import { useEffect, useState } from "react";
import { Pressable, View } from "react-native";

import { NoticeBox } from "@/components/feedback";
import { ScreenContainer, TopBar } from "@/components/layout";
import { AppButton, AppText, BottomSheet, TextField } from "@/components/ui";
import { MyAvatar } from "@/components/wallet";
import { AvatarPickerSheet, SettingsGroup, SettingsRow } from "@/features/profile";
import { useWallet } from "@/hooks/useWallet";
import { useSession } from "@/store/SessionProvider";
import { useNotificationsStore } from "@/store/NotificationsProvider";
import { useSettings } from "@/store/SettingsProvider";
import { useTheme } from "@/theme";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Hides most of the Ghana Card number: GHA-•••••6789-0. */
function maskGhanaCard(value: string) {
  const match = /^GHA-(\d{9})-(\d)$/.exec(value);
  return match ? `GHA-•••••${match[1]!.slice(-4)}-${match[2]}` : "GHA-•••••6789-0";
}

/** Personal information (screen 46). Name and Ghana Card come from verification and can't be edited here. */
export default function PersonalInformationScreen() {
  const { colors } = useTheme();
  const { user } = useWallet();
  const { ghanaCardNumber, kycStatus } = useSession();
  const { email, updateSettings } = useSettings();
  const { notify } = useNotificationsStore();
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [draft, setDraft] = useState(email);
  const [copied, setCopied] = useState(false);
  const [isPickingAvatar, setIsPickingAvatar] = useState(false);

  useEffect(() => {
    if (isEditingEmail) setDraft(email);
  }, [isEditingEmail, email]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  const lock = <Ionicons name="lock-closed-outline" size={16} color={colors["text-faint"]} />;
  const trimmed = draft.trim();
  const emailError = trimmed && !EMAIL_PATTERN.test(trimmed) ? "Enter an email like name@example.com" : undefined;

  return (
    <ScreenContainer>
      <TopBar title="Personal information" />

      <View className="mt-6 items-center">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Change picture"
          onPress={() => setIsPickingAvatar(true)}
          className="active:opacity-80"
        >
          <MyAvatar size={96} />
          <View className="absolute bottom-0 right-0 h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-signal">
            <Ionicons name="camera" size={15} color={colors["on-signal"]} />
          </View>
        </Pressable>
        <AppText tone="accent" weight="medium" className="mt-3" onPress={() => setIsPickingAvatar(true)}>
          Change picture
        </AppText>
      </View>

      <SettingsGroup title="From your verification">
        <SettingsRow title="Full name" subtitle={`${user.firstName} ${user.lastName}`} right={lock} />
        <SettingsRow title="Ghana Card" subtitle={maskGhanaCard(ghanaCardNumber)} right={lock} />
        <SettingsRow
          title="Verification"
          subtitle={kycStatus === "approved" ? "Approved" : kycStatus === "pending" ? "In review" : "Not finished"}
          right={
            <Ionicons
              name={kycStatus === "approved" ? "checkmark-circle" : "time-outline"}
              size={18}
              color={kycStatus === "approved" ? colors.success : colors.warning}
            />
          }
        />
      </SettingsGroup>

      <SettingsGroup title="Contact">
        <SettingsRow title="Phone number" subtitle={user.phone} right={lock} />
        <SettingsRow
          title="Username"
          subtitle={`@${user.username}`}
          right={
            <AppText variant="small" tone="accent">
              {copied ? "Copied" : "Copy"}
            </AppText>
          }
          onPress={async () => {
            await Clipboard.setStringAsync(`@${user.username}`).catch(() => {});
            setCopied(true);
          }}
        />
        <SettingsRow
          title="Email"
          subtitle={email || "Add an email for receipts"}
          right={
            <AppText variant="small" tone="accent">
              {email ? "Edit" : "Add"}
            </AppText>
          }
          onPress={() => setIsEditingEmail(true)}
        />
      </SettingsGroup>

      <NoticeBox
        tone="info"
        className="mt-5"
        message="Your name and Ghana Card come from your verification. To change them, or your phone number, contact support."
      />

      <BottomSheet visible={isEditingEmail} onClose={() => setIsEditingEmail(false)} title={email ? "Edit email" : "Add email"}>
        <AppText variant="small" tone="secondary" className="text-center">
          We'll send receipts and security notices here.
        </AppText>
        <TextField
          className="mt-5"
          icon="mail-outline"
          value={draft}
          onChangeText={setDraft}
          placeholder="name@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoFocus
          error={emailError}
        />
        <AppButton
          className="mb-2 mt-5"
          title="Save"
          disabled={!!emailError || trimmed === email}
          onPress={() => {
            updateSettings({ email: trimmed });
            notify({
              kind: "security",
              title: email ? "Email changed" : "Email added",
              body: `Receipts will go to ${trimmed}.`,
              link: { pathname: "/settings/personal-information" },
            });
            setIsEditingEmail(false);
          }}
        />
        {email ? (
          <AppButton
            className="mb-2"
            title="Remove email"
            variant="ghost"
            onPress={() => {
              updateSettings({ email: "" });
              setIsEditingEmail(false);
            }}
          />
        ) : null}
      </BottomSheet>
      <AvatarPickerSheet visible={isPickingAvatar} onClose={() => setIsPickingAvatar(false)} />
    </ScreenContainer>
  );
}
