import { ComingSoon } from "@/components/feedback";
import { ScreenContainer } from "@/components/layout";

/** Markets — placeholder until it's built from the design. */
export default function MarketsScreen() {
  return (
    <ScreenContainer hasTabBar scrollable={false}>
      <ComingSoon eyebrow="Watch the" title="Markets" icon="stats-chart-outline" />
    </ScreenContainer>
  );
}
