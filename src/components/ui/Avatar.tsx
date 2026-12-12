import { View } from "react-native";

import { cn } from "@/utils/cn";

import { AppText } from "./AppText";

type AvatarProps = {
  name: string;
  size?: number;
  className?: string;
};

function initialsOf(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}

/** Round avatar with initials in lime on dark olive, e.g. "KA" for Kofi Asante. */
export function Avatar({ name, size = 44, className }: AvatarProps) {
  return (
    <View
      style={{ width: size, height: size, borderRadius: size / 2 }}
      className={cn("items-center justify-center border border-border-strong bg-olive", className)}
    >
      <AppText tone="accent" weight="semibold" style={{ fontSize: size * 0.36, lineHeight: size * 0.5 }}>
        {initialsOf(name)}
      </AppText>
    </View>
  );
}
