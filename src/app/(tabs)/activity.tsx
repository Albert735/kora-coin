import { ComingSoon } from "@/components/feedback";
import { ScreenContainer } from "@/components/layout";

/** Activity — placeholder until it's built from the design. */
export default function ActivityScreen() {
  return (
    <ScreenContainer hasTabBar scrollable={false}>
      <ComingSoon eyebrow="All your" title="Activity" icon="time-outline" />
    </ScreenContainer>
  );
}
