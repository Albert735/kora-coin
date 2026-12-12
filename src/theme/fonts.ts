import { BarlowCondensed_600SemiBold } from "@expo-google-fonts/barlow-condensed/600SemiBold";
import { BarlowCondensed_800ExtraBold } from "@expo-google-fonts/barlow-condensed/800ExtraBold";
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
  BarlowCondensed_600SemiBold,
  BarlowCondensed_800ExtraBold,
};

/**
 * Inter for all text. Barlow Condensed for the big uppercase screen words
 * ("MONEY", "ACTIVITY") and for amounts and the number pad.
 * Each weight is its own font file, so pick the family instead of fontWeight.
 */
export const fonts = {
  regular: "Inter_400Regular",
  medium: "Inter_500Medium",
  semibold: "Inter_600SemiBold",
  bold: "Inter_700Bold",
  hero: "BarlowCondensed_800ExtraBold",
  number: "BarlowCondensed_600SemiBold",
} as const;

export type FontWeight = "regular" | "medium" | "semibold" | "bold";
