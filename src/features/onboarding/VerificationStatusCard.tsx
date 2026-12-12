import Ionicons from "@expo/vector-icons/Ionicons";
import { ActivityIndicator, View } from "react-native";

import { AppText, Card, TicketDivider } from "@/components/ui";
import type { KycStatus } from "@/store/SessionProvider";
import { useTheme } from "@/theme";

type VerificationStatusCardProps = {
  status: KycStatus;
  fullName: string;
  phone: string;
  ghanaCardNumber: string;
};

/** Glowing status badge (pending spinner or lime check) above a receipt-style summary. */
export function VerificationStatusCard({ status, fullName, phone, ghanaCardNumber }: VerificationStatusCardProps) {
  const { colors } = useTheme();
  const isApproved = status === "approved";

  const rows: [string, string][] = [
    ["Name", fullName],
    ["Phone", phone],
    ["Ghana Card", ghanaCardNumber],
    ["Status", isApproved ? "Approved" : "Pending review"],
  ];

  return (
    <View className="mt-10 items-center">
      <View
        className="h-28 w-28 items-center justify-center rounded-full border-2 border-lime bg-card"
        style={{ shadowColor: colors.lime, shadowOpacity: 0.45, shadowRadius: 24, shadowOffset: { width: 0, height: 0 } }}
      >
        {isApproved ? (
          <Ionicons name="checkmark" size={52} color={colors.accent} />
        ) : (
          <ActivityIndicator size="large" color={colors.accent} />
        )}
      </View>

      <AppText weight="bold" className="mt-6 text-center" style={{ fontSize: 26, lineHeight: 32 }}>
        {isApproved ? "You're verified" : "Checking your details"}
      </AppText>
      <AppText tone="secondary" className="mt-2 text-center">
        {isApproved ? "You're ready to send, receive and convert." : "Usually under 2 minutes. You can wait here."}
      </AppText>

      <Card className="mt-8 w-full">
        <AppText variant="small" tone="secondary">
          Verification summary
        </AppText>
        <TicketDivider />
        {rows.map(([label, value]) => (
          <View key={label} className="flex-row justify-between py-2">
            <AppText tone="secondary">{label}</AppText>
            <AppText
              weight="semibold"
              tone={label === "Status" ? (isApproved ? "success" : "warning") : "primary"}
              numeric
            >
              {value}
            </AppText>
          </View>
        ))}
      </Card>
    </View>
  );
}
