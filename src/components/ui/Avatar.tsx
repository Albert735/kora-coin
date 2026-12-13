import { Image, View } from "react-native";
import { SvgXml } from "react-native-svg";

import { generatedAvatarSvg } from "@/services/avatar";
import type { AvatarImage } from "@/types/avatar";
import { cn } from "@/utils/cn";

import { AppText } from "./AppText";

type AvatarProps = {
  name: string;
  size?: number;
  /** A generated face or a photo. Without one, the initials show. */
  image?: AvatarImage | null;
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

/** Round avatar: the person's photo or generated face, otherwise their initials ("KA" for Kofi Asante). */
export function Avatar({ name, size = 44, image, className }: AvatarProps) {
  const round = { width: size, height: size, borderRadius: size / 2 };

  if (image?.kind === "photo") {
    return (
      <View style={round} className={cn("overflow-hidden border border-border bg-card-raised", className)}>
        <Image source={{ uri: image.uri }} style={{ width: size, height: size }} accessibilityIgnoresInvertColors />
      </View>
    );
  }

  if (image?.kind === "generated") {
    return (
      <View style={round} className={cn("overflow-hidden", className)}>
        <SvgXml xml={generatedAvatarSvg(image.seed)} width={size} height={size} />
      </View>
    );
  }

  return (
    <View style={round} className={cn("items-center justify-center border border-border bg-card-raised", className)}>
      <AppText weight="regular" style={{ fontSize: size * 0.34, lineHeight: size * 0.46 }}>
        {initialsOf(name)}
      </AppText>
    </View>
  );
}
