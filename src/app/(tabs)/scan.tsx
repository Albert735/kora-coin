import { ComingSoon } from "@/components/feedback";
import { ScreenContainer } from "@/components/layout";

/** Scan to pay — placeholder until it's built from the design. */
export default function ScanScreen() {
  return (
    <ScreenContainer hasTabBar scrollable={false}>
      <ComingSoon title="Scan to pay" icon="scan-outline" />
    </ScreenContainer>
  );
}
