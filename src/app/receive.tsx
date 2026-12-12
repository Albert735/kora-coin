import { useState } from "react";
import { Share, View } from "react-native";

import { NoticeBox } from "@/components/feedback";
import { ScreenContainer, TopBar } from "@/components/layout";
import { AppButton, Card } from "@/components/ui";
import { ASSETS } from "@/data/mock";
import { CopyRow, QrCard, RequestAmount } from "@/features/receive";
import { VerifiedName } from "@/features/send";
import { useWallet } from "@/hooks/useWallet";
import type { AssetCode } from "@/types/wallet";
import { buildPayLink } from "@/utils/payLink";

/** Receive (screen 29): your QR code and details, so people can pay you. */
export default function ReceiveScreen() {
  const { user } = useWallet();
  const [amount, setAmount] = useState("");
  const [asset, setAsset] = useState<AssetCode>("USDT");

  const fullName = `${user.firstName} ${user.lastName}`;
  const hasAmount = Number(amount) > 0;
  const unit = ASSETS[asset].unit || "GH₵";
  const amountText = asset === "GHS" ? `GH₵ ${amount}` : `${amount} ${unit}`;
  const link = buildPayLink({ username: user.username, amount: hasAmount ? amount : undefined, asset });

  const onShare = () =>
    Share.share({
      message: hasAmount
        ? `Pay me ${amountText} on Kora Coin: @${user.username} (${fullName})`
        : `Pay me on Kora Coin: @${user.username} (${fullName}), ${user.phone}`,
    }).catch(() => {});

  return (
    <ScreenContainer footer={<AppButton title="Share my details" icon="share-outline" onPress={onShare} />}>
      <TopBar title="Receive" />

      <View className="mt-6">
        <QrCard value={link} caption={hasAmount ? `Scan to pay ${amountText}` : `Scan to pay ${user.firstName}`} />
      </View>

      <View className="mt-5 items-center">
        <VerifiedName name={fullName} isVerified size={18} />
      </View>

      <Card className="mt-5 py-1">
        <CopyRow label="Username" value={`@${user.username}`} copyValue={user.username} />
        <CopyRow label="Phone number" value={user.phone} copyValue={user.phone.replace(/\s/g, "")} showDivider />
      </Card>

      <View className="mt-3">
        <RequestAmount amount={amount} asset={asset} onAmountChange={setAmount} onAssetChange={setAsset} />
      </View>

      <NoticeBox
        tone="info"
        className="mt-3"
        message="Only share this with people you expect money from. Kora Coin will never ask for your PIN or code."
      />
    </ScreenContainer>
  );
}
