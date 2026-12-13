import Ionicons from "@expo/vector-icons/Ionicons";
import { useEffect, useState } from "react";
import { Pressable, View } from "react-native";

import { PopIn } from "@/components/motion";
import { AppButton, AppText, Avatar, BottomSheet } from "@/components/ui";
import { MyAvatar } from "@/components/wallet";
import { newAvatarSeed, pickAvatarPhoto } from "@/services/avatar";
import { useSession } from "@/store/SessionProvider";
import { useTheme } from "@/theme";
import { cn } from "@/utils/cn";

const CHOICES = 8;
const newChoices = () => Array.from({ length: CHOICES }, newAvatarSeed);

type AvatarPickerSheetProps = { visible: boolean; onClose: () => void };

/**
 * Change picture: pick one of 8 generated faces (Shuffle for more), or use a photo.
 * Changes apply straight away; the big preview shows the current one.
 */
export function AvatarPickerSheet({ visible, onClose }: AvatarPickerSheetProps) {
  const { colors } = useTheme();
  const { avatar, setAvatar, firstName, lastName } = useSession();
  const [choices, setChoices] = useState(newChoices);
  const [isPicking, setIsPicking] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const selectedSeed = avatar?.kind === "generated" ? avatar.seed : null;

  useEffect(() => {
    if (visible) {
      setChoices(newChoices());
      setPhotoError(null);
    }
  }, [visible]);

  const choosePhoto = async () => {
    setIsPicking(true);
    setPhotoError(null);
    try {
      const uri = await pickAvatarPhoto();
      if (uri) setAvatar({ kind: "photo", uri });
    } catch {
      setPhotoError("Couldn't use that photo. Try another one.");
    } finally {
      setIsPicking(false);
    }
  };

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Change picture">
      <View className="items-center">
        {/* Re-keyed so the preview pops each time it changes. */}
        <PopIn key={avatar?.kind === "photo" ? avatar.uri : (selectedSeed ?? "none")} from={0.7}>
          <MyAvatar size={96} />
        </PopIn>
      </View>

      <View className="mt-5 flex-row items-center justify-between">
        <AppText variant="small" tone="secondary">
          Pick a face
        </AppText>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Shuffle faces"
          onPress={() => setChoices(newChoices())}
          hitSlop={8}
          className="flex-row items-center gap-1.5 active:opacity-60"
        >
          <Ionicons name="shuffle" size={18} color={colors.accent} />
          <AppText variant="small" tone="accent" weight="medium">
            Shuffle
          </AppText>
        </Pressable>
      </View>

      <View className="mt-3 flex-row flex-wrap justify-between gap-y-3">
        {choices.map((seed, index) => {
          const isSelected = seed === selectedSeed;
          return (
            <PopIn key={seed} delay={index * 35} from={0.6}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Face ${index + 1}`}
                accessibilityState={{ selected: isSelected }}
                onPress={() => setAvatar({ kind: "generated", seed })}
                className={cn("rounded-full border-2 p-0.5", isSelected ? "border-signal" : "border-transparent")}
              >
                <Avatar name={`${firstName} ${lastName}`} image={{ kind: "generated", seed }} size={64} />
              </Pressable>
            </PopIn>
          );
        })}
      </View>

      <AppButton
        title="Choose a photo"
        variant="secondary"
        icon="image-outline"
        loading={isPicking}
        className="mt-6"
        onPress={choosePhoto}
      />
      {photoError ? (
        <AppText variant="small" tone="error" className="mt-2 text-center">
          {photoError}
        </AppText>
      ) : null}
      {avatar?.kind === "photo" ? (
        <AppButton
          title="Remove photo"
          variant="ghost"
          className="mt-1"
          onPress={() => setAvatar({ kind: "generated", seed: choices[0]! })}
        />
      ) : null}
      <AppButton title="Done" className="mb-2 mt-3" onPress={onClose} />
    </BottomSheet>
  );
}
