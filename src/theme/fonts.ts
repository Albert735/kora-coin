import { Inter_300Light } from "@expo-google-fonts/inter/300Light";
import { Inter_400Regular } from "@expo-google-fonts/inter/400Regular";
import { Inter_500Medium } from "@expo-google-fonts/inter/500Medium";
import { Inter_600SemiBold } from "@expo-google-fonts/inter/600SemiBold";

/** Font files loaded at startup (see src/app/_layout.tsx). */
export const fontFiles = {
  Inter_300Light,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
};

/**
 * One light grotesk for everything. Hierarchy comes from size, placement and
 * color, not heavy weights: big headings and amounts are Light; text is Regular;
 * Medium only for names and labels that must stand out.
 * Each weight is its own font file, so pick the family instead of fontWeight.
 */
export const fonts = {
  light: "Inter_300Light",
  regular: "Inter_400Regular",
  medium: "Inter_500Medium",
  semibold: "Inter_600SemiBold",
} as const;

export type FontWeight = "light" | "regular" | "medium" | "semibold";
