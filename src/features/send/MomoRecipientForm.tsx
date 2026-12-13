import Ionicons from "@expo/vector-icons/Ionicons";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

import { AppText, Card } from "@/components/ui";
import { PhoneNumberField } from "@/components/wallet";
import { lookUpMomoName, MOMO_NETWORKS } from "@/data/mock";
import { useTheme } from "@/theme";
import type { MomoNetwork, MomoRecipient } from "@/types/wallet";
import { detectMomoNetwork } from "@/utils/momo";
import { validateGhanaPhone } from "@/utils/phone";

import { NetworkChips } from "./NetworkChips";

type NameCheck = { state: "idle" } | { state: "checking" } | { state: "found"; name: string } | { state: "not-found" };

type MomoRecipientFormProps = {
  /** Number to start with (e.g. from "Send to Mobile Money" on the Kora Coin tab). */
  initialPhone?: string;
  /** Called with the wallet once the name check passes, or null while it's incomplete. */
  onChange: (recipient: MomoRecipient | null) => void;
  label?: string;
  hint?: string;
  /** Your own number and name: the name check returns your name for it (Add money, Cash out). */
  ownWallet?: { phone: string; name: string };
};

/** Pause before the simulated name check, as a real network lookup would take. */
const NAME_CHECK_MS = 900;

/**
 * Mobile Money recipient: number → network (auto-detected, editable) → name check with the network.
 * You can only continue once the registered name is shown.
 */
export function MomoRecipientForm({
  initialPhone = "",
  onChange,
  label = "Mobile Money number",
  hint = "We'll check the name on the wallet before you send.",
  ownWallet,
}: MomoRecipientFormProps) {
  const { colors } = useTheme();
  const [phone, setPhone] = useState(initialPhone);
  const [network, setNetwork] = useState<MomoNetwork | null>(detectMomoNetwork(initialPhone));
  const [check, setCheck] = useState<NameCheck>({ state: "idle" });

  const phoneError = phone.length === 9 ? validateGhanaPhone(phone) : null;
  const isComplete = phone.length === 9 && !phoneError && !!network;

  // Run the name check whenever the number and network are complete.
  useEffect(() => {
    if (!isComplete || !network) {
      setCheck({ state: "idle" });
      onChange(null);
      return;
    }
    setCheck({ state: "checking" });
    onChange(null);
    const timer = setTimeout(() => {
      const name = ownWallet && phone === ownWallet.phone ? ownWallet.name : lookUpMomoName(phone);
      if (name) {
        setCheck({ state: "found", name });
        onChange({ phone, network, registeredName: name });
      } else {
        setCheck({ state: "not-found" });
      }
    }, NAME_CHECK_MS);
    return () => clearTimeout(timer);
    // onChange is intentionally left out: it's recreated by the parent on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phone, network, isComplete]);

  const onPhoneChange = (value: string) => {
    setPhone(value);
    const detected = detectMomoNetwork(value);
    if (value.length >= 2) setNetwork(detected);
  };

  return (
    <View>
      <PhoneNumberField
        label={label}
        value={phone}
        onChange={onPhoneChange}
        error={phoneError}
        hint={hint}
      />

      <AppText variant="small" tone="secondary" className="mb-2 mt-5">
        Network {phone.length >= 2 && detectMomoNetwork(phone) ? "(picked from the number)" : ""}
      </AppText>
      <NetworkChips value={network} onChange={setNetwork} />

      {check.state !== "idle" ? (
        <Card className="mt-6 flex-row items-center gap-3">
          {check.state === "checking" ? (
            <>
              <ActivityIndicator color={colors.accent} />
              <AppText tone="secondary">Checking the name with {network ? MOMO_NETWORKS[network].name : "the network"}…</AppText>
            </>
          ) : check.state === "found" ? (
            <>
              <View className="h-10 w-10 items-center justify-center rounded-full bg-signal">
                <Ionicons name="checkmark" size={22} color={colors["on-signal"]} />
              </View>
              <View className="flex-1">
                <AppText variant="small" tone="secondary">
                  Registered name
                </AppText>
                <AppText weight="medium" style={{ fontSize: 17, lineHeight: 23 }}>
                  {check.name}
                </AppText>
                {ownWallet ? null : (
                  <AppText variant="caption" tone="secondary">
                    Is this who you want to pay? If not, check the number.
                  </AppText>
                )}
              </View>
            </>
          ) : (
            <>
              <Ionicons name="close-circle" size={26} color={colors.error} />
              <View className="flex-1">
                <AppText weight="medium">No wallet found</AppText>
                <AppText variant="small" tone="secondary">
                  There's no {network ? MOMO_NETWORKS[network].name : "Mobile Money"} wallet on this number. Check the number or the network.
                </AppText>
              </View>
            </>
          )}
        </Card>
      ) : null}
    </View>
  );
}
