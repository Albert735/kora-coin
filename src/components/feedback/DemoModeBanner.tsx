import { View } from "react-native";

import { cn } from "@/utils/cn";

import { AppText } from "../ui/AppText";

/** Shown on money screens: this build only uses test funds. */
export function DemoModeBanner({ className }: { className?: string }) {
  return (
    <View className={cn("rounded-input bg-warning/10 px-4 py-3", className)}>
      <AppText variant="caption" className="text-warning">
        Demo mode: Test funds only
      </AppText>
    </View>
  );
}
