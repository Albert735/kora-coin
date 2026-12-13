import { View } from "react-native";

import { NoticeBox } from "@/components/feedback";
import { SectionHeader } from "@/components/layout";
import { AppText, Card, DetailRows } from "@/components/ui";
import { ASSET_ABOUT, ASSET_NAMES } from "@/data/mock";
import type { AssetCode } from "@/types/wallet";

/** About Bitcoin / Tether / Ghana Cedi: a plain summary, key facts, and a caution for volatile assets. */
export function AboutAsset({ code }: { code: AssetCode }) {
  const about = ASSET_ABOUT[code];
  return (
    <Card>
      <SectionHeader title={`About ${ASSET_NAMES[code]}`} />
      <AppText variant="small" tone="secondary" className="mt-2" style={{ lineHeight: 20 }}>
        {about.summary}
      </AppText>
      <View className="mt-3">
        <DetailRows rows={about.rows} />
      </View>
      {about.caution ? <NoticeBox className="mt-4" message={about.caution} /> : null}
    </Card>
  );
}
