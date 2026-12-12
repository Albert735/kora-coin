import { BarlowCondensed_900Black } from "@expo-google-fonts/barlow-condensed/900Black";
import { Inter_400Regular } from "@expo-google-fonts/inter/400Regular";
import { Inter_500Medium } from "@expo-google-fonts/inter/500Medium";
import { Inter_600SemiBold } from "@expo-google-fonts/inter/600SemiBold";
import { Inter_700Bold } from "@expo-google-fonts/inter/700Bold";

/** Font files loaded at startup (see src/app/_layout.tsx). */
export const fontFiles = {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  BarlowCondensed_900Black,
};

/**
 * Inter for all text; Barlow Condensed Black for big display numbers and
 * uppercase headline blocks. Each weight is its own font file, so pick the
 * family by weight instead of using fontWeight.
 */
export const fonts = {
  regular: "Inter_400Regular",
  medium: "Inter_500Medium",
  semibold: "Inter_600SemiBold",
  bold: "Inter_700Bold",
  display: "BarlowCondensed_900Black",
} as const;

export type FontWeight = keyof Omit<typeof fonts, "display">;
