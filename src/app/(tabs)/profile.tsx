import { ComingSoon } from "@/components/feedback";
import { ScreenContainer } from "@/components/layout";

/** Profile — placeholder until it's built from the design. */
export default function ProfileScreen() {
  return (
    <ScreenContainer hasTabBar scrollable={false}>
      <ComingSoon eyebrow="Your" title="Profile" icon="person-outline" />
    </ScreenContainer>
  );
}
