import { useEffect, useState } from "react";

import { getBiometricLabel } from "@/services/biometrics";

/** "Face ID" / "Fingerprint" when the phone has it set up, otherwise null. */
export function useBiometricLabel() {
  const [label, setLabel] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    getBiometricLabel().then((value) => active && setLabel(value));
    return () => {
      active = false;
    };
  }, []);
  return label;
}
