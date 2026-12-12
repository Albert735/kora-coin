import { ScrollView } from "react-native";

import { Chip } from "@/components/ui";

import { ACTIVITY_FILTERS, type ActivityFilter } from "./activityFilters";

type ActivityFilterChipsProps = {
  value: ActivityFilter;
  onChange: (filter: ActivityFilter) => void;
};

/** All · Sent · Received · Mobile Money · Deposits. Scrolls sideways on small phones. */
export function ActivityFilterChips({ value, onChange }: ActivityFilterChipsProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-screen" contentContainerClassName="gap-2 px-screen">
      {ACTIVITY_FILTERS.map((filter) => (
        <Chip key={filter.value} label={filter.label} selected={filter.value === value} onPress={() => onChange(filter.value)} />
      ))}
    </ScrollView>
  );
}
