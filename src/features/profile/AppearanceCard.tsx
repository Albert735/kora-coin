import { View } from "react-native";

import { SectionHeader } from "@/components/layout";
import { AppText, Card, Chip } from "@/components/ui";
import { useTheme, type ThemePreference } from "@/theme";

const OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

/** Profile → Appearance: follow the phone, or force light or dark mode. The choice is saved. */
export function AppearanceCard({ className }: { className?: string }) {
  const { preference, setPreference } = useTheme();

  return (
    <Card className={className}>
      <SectionHeader title="Appearance" />
      <AppText variant="small" tone="secondary" className="mt-1">
        System follows your phone's light or dark setting.
      </AppText>
      <View className="mt-4 flex-row gap-2">
        {OPTIONS.map((option) => (
          <Chip
            key={option.value}
            label={option.label}
            selected={preference === option.value}
            onPress={() => setPreference(option.value)}
          />
        ))}
      </View>
    </Card>
  );
}
