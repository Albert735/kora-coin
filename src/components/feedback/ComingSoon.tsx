import { View } from "react-native";

import { AppText } from "../ui/AppText";
import type { IconName } from "../ui/IconButton";

import { EmptyState } from "./EmptyState";

type ComingSoonProps = {
  title: string;
  icon?: IconName;
};

/** Placeholder for screens that aren't built yet. */
export function ComingSoon({ title, icon = "construct-outline" }: ComingSoonProps) {
  return (
    <View className="flex-1">
      <AppText variant="title" className="mt-2">
        {title}
      </AppText>
      <View className="flex-1 justify-center">
        <EmptyState icon={icon} title="Coming soon" message="This screen is next on the build list." />
      </View>
    </View>
  );
}
