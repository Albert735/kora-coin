import { createAvatar } from "@dicebear/core";
import * as notionists from "@dicebear/notionists";
import { Platform } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { File, Paths } from "expo-file-system";

/**
 * Generated avatars: friendly line-drawn people ("Notionists" by Zoish, CC0, via DiceBear),
 * drawn on the phone from a seed, so no network and the same seed always gives the same face.
 */

/** Warm, soft backgrounds that sit well next to the orange. */
const BACKGROUNDS = [
  "ffd9c2",
  "ffc9a6",
  "ffe7d6",
  "f6d6c8",
  "e9dccf",
  "d8e6df",
  "dde3f3",
  "f3e6c4",
];

const cache = new Map<string, string>();

/** The SVG for a seed. Cached, because the same face shows on several screens. */
export function generatedAvatarSvg(seed: string) {
  let svg = cache.get(seed);
  if (!svg) {
    svg = createAvatar(notionists, {
      seed,
      backgroundColor: BACKGROUNDS,
      backgroundType: ["solid"],
      radius: 50,
    }).toString();
    cache.set(seed, svg);
  }
  return svg;
}

/** A fresh random seed: a new face. */
export function newAvatarSeed() {
  return Math.random().toString(36).slice(2, 10);
}

/**
 * Lets the person pick a photo, cropped square. Returns a uri that stays valid after the app
 * restarts (copied into the app's documents folder), or null if they cancelled.
 * Web: the photo is kept as a data URL.
 */
export async function pickAvatarPhoto(): Promise<string | null> {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.7,
    base64: Platform.OS === "web",
  });
  if (result.canceled || !result.assets[0]) return null;
  const asset = result.assets[0];

  if (Platform.OS === "web") {
    return asset.base64
      ? `data:${asset.mimeType ?? "image/jpeg"};base64,${asset.base64}`
      : asset.uri;
  }

  // The picker's file lives in a cache folder the system can clear; keep our own copy.
  const saved = new File(Paths.document, `avatar-${Date.now()}.jpg`);
  await new File(asset.uri).copy(saved);
  return saved.uri;
}

/** Deletes a photo we saved, when it's replaced. Ignores anything that isn't ours. */
export function deleteAvatarPhoto(uri: string) {
  if (Platform.OS === "web" || !uri.startsWith(Paths.document.uri)) return;
  try {
    const file = new File(uri);
    if (file.exists) file.delete();
  } catch {
    // Nothing to clean up.
  }
}
