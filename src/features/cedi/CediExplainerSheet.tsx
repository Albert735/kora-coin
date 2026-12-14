import { View } from "react-native";

import { AppButton, AppText, BottomSheet, IconCircle } from "@/components/ui";

import { CediFlow } from "./CediFlow";
import { CEDI_REASONS } from "./reasons";

/** "Why a cedi wallet?": the MoMo ⇄ cedis ⇄ dollars picture and four reasons. */
export function CediExplainerSheet({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  return (
    <BottomSheet visible={visible} onClose={onClose} title="Why a cedi wallet?">
      <AppText tone="secondary" className="text-center">
        MoMo stays where you keep your cedis. Your cedi wallet is the stop
        between MoMo and your dollars.
      </AppText>

      <View className="mt-6">
        <CediFlow />
      </View>

      <View className="mt-6 gap-4">
        {CEDI_REASONS.map((reason) => (
          <View key={reason.title} className="flex-row items-start gap-3">
            <IconCircle icon={reason.icon} size={36} />
            <View className="min-w-0 flex-1">
              <AppText weight="medium">{reason.title}</AppText>
              <AppText variant="small" tone="secondary" className="mt-0.5">
                {reason.line}
              </AppText>
            </View>
          </View>
        ))}
      </View>

      <AppText variant="caption" tone="faint" className="mt-5 text-center">
        Tip: keep here what you plan to convert or send, not all your savings.
      </AppText>
      <AppButton title="Got it" className="mb-2 mt-4" onPress={onClose} />
    </BottomSheet>
  );
}
