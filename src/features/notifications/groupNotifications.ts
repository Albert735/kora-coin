import type { AppNotification, NotificationKind } from "@/types/notification";

export type NotificationFilter = "all" | "money" | "price" | "security";

export const NOTIFICATION_FILTERS: { value: NotificationFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "money", label: "Money" },
  { value: "price", label: "Prices" },
  { value: "security", label: "Security" },
];

const FILTER_KINDS: Record<Exclude<NotificationFilter, "all">, NotificationKind[]> = {
  money: ["money"],
  price: ["price"],
  security: ["security", "account"],
};

function dayLabel(date: Date, now: Date) {
  const start = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const days = Math.round((start(now) - start(date)) / 86_400_000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  return date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "short" });
}

/** Keeps the chosen kind and groups by day: Today, Yesterday, "Thursday, 10 Dec". */
export function groupNotifications<T extends AppNotification>(items: T[], filter: NotificationFilter, now = new Date()) {
  const kept = filter === "all" ? items : items.filter((n) => FILTER_KINDS[filter].includes(n.kind));
  const groups: { label: string; items: T[] }[] = [];
  for (const item of kept) {
    const label = dayLabel(item.createdAt, now);
    const last = groups[groups.length - 1];
    if (last?.label === label) last.items.push(item);
    else groups.push({ label, items: [item] });
  }
  return groups;
}
