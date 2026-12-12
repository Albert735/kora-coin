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

/** Lime circle with initials, e.g. "KA" for Kofi Asante. */
export function Avatar({ name, size = 44, className }: AvatarProps) {
  return (
    <View
      style={{ width: size, height: size, borderRadius: size / 2 }}
      className={cn("items-center justify-center bg-primary", className)}
    >
      <AppText tone="dark" className="font-bold" style={{ fontSize: size * 0.36 }}>
        {initialsOf(name)}
      </AppText>
    </View>
  );
}
