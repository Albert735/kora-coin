import type { IconName } from "@/components/ui";

/** Why keep some cedis in Kora when MoMo already holds cedis. Short, plain, no hype. */
export const CEDI_REASONS: { icon: IconName; title: string; line: string }[] = [
  {
    icon: "flash-outline",
    title: "Convert the moment you want",
    line: "Buy or sell USDT instantly, without a MoMo approval each time.",
  },
  {
    icon: "people-outline",
    title: "Free to any Kora user",
    line: "Send cedis to anyone on Kora Coin instantly, whatever their network.",
  },
  {
    icon: "arrow-down-circle-outline",
    title: "Somewhere for money to land",
    line: "Sell USDT or get paid, and keep the cedis here until you need them.",
  },
  {
    icon: "business-outline",
    title: "Back to MoMo any time",
    line: "Cash out to your own MTN, Telecel or AT wallet (1% fee).",
  },
];
