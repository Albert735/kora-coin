import { Children, isValidElement, cloneElement, type ReactElement, type ReactNode } from "react";
import { View } from "react-native";

import { AppText, Card } from "@/components/ui";
import { cn } from "@/utils/cn";

type SettingsGroupProps = {
  /** Small grey label above the card, e.g. "Security". */
  title?: string;
  children: ReactNode;
  className?: string;
};

/** A card of SettingsRows with hairlines between them. */
export function SettingsGroup({ title, children, className }: SettingsGroupProps) {
  const rows = Children.toArray(children).filter(isValidElement) as ReactElement<{ showDivider?: boolean }>[];
  return (
    <View className={cn("mt-5", className)}>
      {title ? (
        <AppText variant="small" tone="secondary" className="mb-2 ml-1">
          {title}
        </AppText>
      ) : null}
      <Card className="py-0">{rows.map((row, index) => cloneElement(row, { showDivider: index > 0 }))}</Card>
    </View>
  );
}
