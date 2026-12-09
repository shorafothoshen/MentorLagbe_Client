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
      "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/45 dark:text-emerald-300",
    red: "border-red-200 bg-red-50 text-red-800 dark:border-red-800/70 dark:bg-red-950/45 dark:text-red-300",
    neutral:
      "border-border bg-muted/60 text-muted-foreground dark:bg-muted/45",
  };

  return (
    <Badge
      variant="outline"
      className={`h-6 rounded-full px-2.5 font-semibold ${toneClasses[tone]}`}
    >
      {label}
    </Badge>
  );
}
