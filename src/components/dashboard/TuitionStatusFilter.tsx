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
      className="mt-6 flex flex-wrap gap-2"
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
          className="h-9 rounded-full px-4"
        >
          {status} <span className="ml-1 opacity-75">{counts[status]}</span>
        </Button>
      ))}
    </div>
  );
}
