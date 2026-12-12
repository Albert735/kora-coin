import AsyncStorage from "@react-native-async-storage/async-storage";
import { vars } from "nativewind";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useColorScheme, View } from "react-native";

import { assetColors, dark, gradients, light, toCssVars, type Gradients, type Palette } from "./colors";

/** What the user picked in Profile → Appearance. */
export type ThemePreference = "system" | "light" | "dark";
/** What is actually showing. */
export type ColorScheme = "light" | "dark";

const STORAGE_KEY = "kora:theme";

const cssVars = { dark: vars(toCssVars(dark)), light: vars(toCssVars(light)) };

type ThemeValue = {
  preference: ThemePreference;
  scheme: ColorScheme;
  /** Raw color values for places classes can't reach (icon colors, status bar). */
  colors: Palette & typeof assetColors;
  /** Gradient colors (balance card only). */
  gradients: Gradients;
  /**
   * The theme's CSS variables as a style. Apply it to the root View of anything rendered
   * outside the normal tree (a Modal), so its color classes still work.
   */
  themeStyle: (typeof cssVars)["dark"];
  setPreference: (preference: ThemePreference) => void;
};

const ThemeContext = createContext<ThemeValue | null>(null);

/** Switches the whole app between light and dark. Follows the phone's setting unless the user picks one. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [preference, setPreferenceState] = useState<ThemePreference>("system");

  // Load the saved choice once.
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((saved) => {
        if (saved === "system" || saved === "light" || saved === "dark") setPreferenceState(saved);
      })
      .catch(() => {});
  }, []);

  const scheme: ColorScheme = preference === "system" ? (systemScheme === "light" ? "light" : "dark") : preference;

  const value = useMemo<ThemeValue>(
    () => ({
      preference,
      scheme,
      colors: { ...(scheme === "dark" ? dark : light), ...assetColors },
      gradients: gradients[scheme],
      themeStyle: cssVars[scheme],
      setPreference: (next) => {
        setPreferenceState(next);
        AsyncStorage.setItem(STORAGE_KEY, next).catch(() => {});
      },
    }),
    [preference, scheme],
  );

  return (
    <ThemeContext.Provider value={value}>
      <View style={cssVars[scheme]} className="flex-1 bg-background">
        {children}
      </View>
    </ThemeContext.Provider>
  );
}

/** Current theme: colors, light/dark, and the setter for Profile → Appearance. */
export function useTheme() {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error("useTheme must be used inside ThemeProvider");
  return theme;
}
