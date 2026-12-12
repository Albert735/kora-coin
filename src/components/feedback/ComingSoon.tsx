import { View } from "react-native";

import { ScreenHeader } from "../layout/ScreenHeader";
import type { IconName } from "../ui/IconButton";

import { EmptyState } from "./EmptyState";

type ComingSoonProps = {
  eyebrow: string;
  title: string;
  icon?: IconName;
};

/** Placeholder for tab screens that aren't built yet. */
export function ComingSoon({ eyebrow, title, icon = "construct-outline" }: ComingSoonProps) {
  return (
    <View className="flex-1">
      <ScreenHeader eyebrow={eyebrow} title={title} />
      <View className="flex-1 justify-center">
        <EmptyState icon={icon} title="Coming soon" message="This screen is next on the build list." />
      </View>
    </View>
  );
}
