"use client";

import { Button } from "@/components/ui/Button";

export type TuitionStatusFilterValue = "All" | "Pending" | "Approved" | "Rejected";

const filters: TuitionStatusFilterValue[] = [
  "All",
  "Pending",
  "Approved",
  "Rejected",
];

export function TuitionStatusFilter({
  active,
  counts,
  onChange,
}: {
  active: TuitionStatusFilterValue;
  counts: Record<TuitionStatusFilterValue, number>;
  onChange: (status: TuitionStatusFilterValue) => void;
}) {
  return (
    <div
      className="mt-6 inline-flex max-w-full flex-wrap gap-1.5 rounded-[1.5rem] border border-border/80 bg-card/85 p-1.5 shadow-[0_14px_36px_color-mix(in_oklch,var(--mentor-deep)_7%,transparent)] sm:rounded-full"
      role="group"
      aria-label="Filter tuitions by status"
    >
      {filters.map((status) => (
        <Button
          key={status}
          type="button"
          variant={active === status ? "default" : "outline"}
          aria-pressed={active === status}
          onClick={() => onChange(status)}
          className="h-10 rounded-full px-4 font-bold shadow-none"
        >
          {status} <span className="ml-1 rounded-full bg-foreground/10 px-1.5 py-0.5 text-[11px] opacity-80">{counts[status]}</span>
        </Button>
      ))}
    </div>
  );
}
