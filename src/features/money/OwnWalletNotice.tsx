import { NoticeBox } from "@/components/feedback";

type OwnWalletNoticeProps = {
  registeredName: string;
  yourName: string;
  /** "add" for Add money, "cash-out" for Cash out. */
  flow: "add" | "cash-out";
  className?: string;
};

/** Normalises names so "Kofi  Asante" and "kofi asante" match. */
export function isSameName(a: string, b: string) {
  const clean = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();
  return clean(a) === clean(b);
}

/** Warning shown when the Mobile Money wallet isn't registered in your name. */
export function OwnWalletNotice({ registeredName, yourName, flow, className }: OwnWalletNoticeProps) {
  if (isSameName(registeredName, yourName)) return null;
  return (
    <NoticeBox
      className={className}
      message={
        flow === "add"
          ? `This wallet is registered to ${registeredName}. You can only add money from a wallet in your own name (${yourName}).`
          : `This wallet is registered to ${registeredName}. You can only cash out to a wallet in your own name (${yourName}). To pay someone else, use Send.`
      }
    />
  );
}
