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

/** Quiet round avatar with initials, e.g. "KA" for Kofi Asante. */
export function Avatar({ name, size = 44, className }: AvatarProps) {
  return (
    <View
      style={{ width: size, height: size, borderRadius: size / 2 }}
      className={cn("items-center justify-center border border-border bg-card-raised", className)}
    >
      <AppText weight="regular" style={{ fontSize: size * 0.34, lineHeight: size * 0.46 }}>
        {initialsOf(name)}
      </AppText>
    </View>
  );
}
