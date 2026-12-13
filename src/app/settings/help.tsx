import { useState } from "react";
import { View } from "react-native";

import { NoticeBox } from "@/components/feedback";
import { ScreenContainer, TopBar } from "@/components/layout";
import { AppButton, AppText, BottomSheet, Card } from "@/components/ui";
import { FAQS, FaqItem, SettingsGroup, SettingsRow } from "@/features/profile";

type Contact = { title: string; body: string };

const CONTACTS: Record<"chat" | "call" | "scam", Contact> = {
  chat: { title: "Chat with us", body: "In the full app you'll chat with the Kora Coin team here, 7am to 10pm every day." },
  call: { title: "Call us", body: "In the full app you'll be able to call a local support line from here." },
  scam: {
    title: "Report a scam",
    body: "In the full app you'll report the person, the transfer and any messages here, and we'll freeze the account while we check. Never send more money to 'get your money back'.",
  },
};

/** Help and support (screen 49): common questions, contact options and scam reporting. */
export default function HelpScreen() {
  const [contact, setContact] = useState<Contact | null>(null);

  return (
    <ScreenContainer>
      <TopBar title="Help and support" />

      <AppText variant="small" tone="secondary" className="mb-2 ml-1 mt-5">
        Common questions
      </AppText>
      <Card className="py-0">
        {FAQS.map((faq, index) => (
          <FaqItem key={faq.question} question={faq.question} answer={faq.answer} showDivider={index > 0} />
        ))}
      </Card>

      <SettingsGroup title="Contact us">
        <SettingsRow icon="chatbubbles-outline" title="Chat with us" subtitle="Usually replies in minutes" onPress={() => setContact(CONTACTS.chat)} />
        <SettingsRow icon="call-outline" title="Call us" subtitle="7am to 10pm, every day" onPress={() => setContact(CONTACTS.call)} />
      </SettingsGroup>

      <SettingsGroup title="Something wrong?">
        <SettingsRow
          icon="flag-outline"
          title="Report a scam"
          subtitle="Someone asked for your PIN or tricked you into sending"
          tone="accent"
          onPress={() => setContact(CONTACTS.scam)}
        />
      </SettingsGroup>

      <NoticeBox
        className="mt-5"
        message="We'll never call to ask for your PIN or a code, or ask you to move money. Only trust help you open from inside the app."
      />

      <BottomSheet visible={contact !== null} onClose={() => setContact(null)} title={contact?.title}>
        <View className="items-center">
          <AppText tone="secondary" className="text-center">
            {contact?.body}
          </AppText>
          <AppText variant="small" tone="faint" className="mt-3 text-center">
            Not connected in this demo.
          </AppText>
        </View>
        <AppButton title="OK" className="mb-2 mt-5" onPress={() => setContact(null)} />
      </BottomSheet>
    </ScreenContainer>
  );
}
