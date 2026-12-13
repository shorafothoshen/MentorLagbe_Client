import { Badge } from "@/components/ui/badge";

type StatusBadgeProps = {
  label: string;
};

export function StatusBadge({ label }: StatusBadgeProps) {
  const normalizedLabel = label.trim().toLowerCase();
  const tone =
    normalizedLabel === "pending" ||
    normalizedLabel === "reviewing" ||
    normalizedLabel === "new" ||
    normalizedLabel === "needs review" ||
    normalizedLabel === "needs edit" ||
    normalizedLabel === "draft"
      ? "amber"
      : normalizedLabel === "accepted" ||
          normalizedLabel === "approved" ||
          normalizedLabel === "active" ||
          normalizedLabel === "completed" ||
          normalizedLabel === "filled" ||
          normalizedLabel === "shortlisted"
        ? "green"
        : normalizedLabel === "rejected" ||
            normalizedLabel === "declined" ||
            normalizedLabel === "failed"
          ? "red"
          : "neutral";

  const toneClasses = {
    amber:
      "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800/70 dark:bg-amber-950/45 dark:text-amber-300",
    green:
      "border-primary/25 bg-accent/45 text-accent-foreground dark:border-primary/35 dark:bg-primary/15 dark:text-primary",
    red: "border-red-200 bg-red-50 text-red-800 dark:border-red-800/70 dark:bg-red-950/45 dark:text-red-300",
    neutral:
      "border-border bg-secondary/75 text-secondary-foreground dark:bg-muted/45 dark:text-muted-foreground",
  };

  return (
    <Badge
      variant="outline"
      className={`h-7 rounded-full px-3 font-bold shadow-sm ${toneClasses[tone]}`}
    >
      {label}
    </Badge>
  );
}
