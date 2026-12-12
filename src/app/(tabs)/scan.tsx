import { ComingSoon } from "@/components/feedback";
import { ScreenContainer } from "@/components/layout";

/** Pay — placeholder until it's built from the design. */
export default function ScanScreen() {
  return (
    <ScreenContainer hasTabBar scrollable={false}>
      <ComingSoon eyebrow="Scan to" title="Pay" icon="scan-outline" />
    </ScreenContainer>
  );
}
