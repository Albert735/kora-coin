import { useEffect } from "react";

import { ScreenContainer } from "@/components/layout";
import { AppButton } from "@/components/ui";
import { OnboardingHeader, VerificationStatusCard } from "@/features/onboarding";
import { useSession } from "@/store/SessionProvider";
import { formatInternationalPhone } from "@/utils/phone";

/** Demo: review takes a few seconds. */
const REVIEW_SECONDS = 4;

/** Screen 12: verification status. Pending → Approved, then into the app. */
export default function VerificationStatusScreen() {
  const session = useSession();
  const { kycStatus, updateSession, completeOnboarding } = session;

  useEffect(() => {
    if (kycStatus !== "pending") return;
    const timer = setTimeout(() => updateSession({ kycStatus: "approved" }), REVIEW_SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [kycStatus, updateSession]);

  const isApproved = kycStatus === "approved";

  return (
    <ScreenContainer
      footer={<AppButton title={isApproved ? "Go to Home" : "Checking…"} loading={!isApproved} onPress={completeOnboarding} />}
    >
      <OnboardingHeader step={4} canGoBack={false} />
      <VerificationStatusCard
        status={kycStatus}
        fullName={`${session.firstName} ${session.lastName}`}
        phone={formatInternationalPhone(session.phone)}
        ghanaCardNumber={session.ghanaCardNumber}
      />
    </ScreenContainer>
  );
}
