/** Joins class names and skips empty ones: cn("p-4", isActive && "bg-accent"). */
export function cn(...classNames: (string | false | null | undefined)[]) {
  return classNames.filter(Boolean).join(" ");
}
