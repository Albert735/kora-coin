const time = (d: Date) => d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

/** "10:24" (today) · "Yesterday" · "Mon" · "12 Jun". Short, so it fits on one line in lists. */
export function formatRelativeDate(date: Date, now = new Date()) {
  if (isSameDay(date, now)) return time(date);

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (isSameDay(date, yesterday)) return "Yesterday";

  const daysAgo = (now.getTime() - date.getTime()) / 86_400_000;
  if (daysAgo < 7) return date.toLocaleDateString("en-GB", { weekday: "short" });

  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}
