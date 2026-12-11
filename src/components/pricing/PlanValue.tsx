import { Check, X } from "lucide-react";

export function PlanValue({
  value,
  price = false,
}: {
  value: string | null;
  price?: boolean;
}) {
  if (!value) {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
        <X className="size-4 shrink-0 text-muted-foreground/70" aria-hidden="true" />
        <span>Not included</span>
      </span>
    );
  }

  if (price) {
    return <span className="text-sm font-semibold text-foreground">{value}</span>;
  }

  return (
    <span className="inline-flex items-center gap-2 text-sm text-foreground">
      <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
      <span>{value}</span>
    </span>
  );
}
