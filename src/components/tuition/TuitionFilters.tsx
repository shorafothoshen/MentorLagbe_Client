"use client";

import { Select } from "@base-ui/react/select";
import {
  Check,
  ChevronDown,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/Button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CLASS_LEVELS, SUBJECTS } from "@/types/tuition";

export type TuitionFilterValues = {
  search: string;
  subject: string;
  classLevel: string;
  mode: string;
};

type TuitionFilterKey = keyof TuitionFilterValues;

type SelectOption = {
  label: string;
  value: string;
};

type TuitionFiltersProps = {
  filters: TuitionFilterValues;
  resultCount: number;
  totalCount: number;
  onFilterChange: (key: TuitionFilterKey, value: string) => void;
  onClear: () => void;
};

const subjectOptions: SelectOption[] = SUBJECTS.map((subject) => ({
  label: subject,
  value: subject,
}));

const classLevelOptions: SelectOption[] = CLASS_LEVELS.map((classLevel) => ({
  label: classLevel,
  value: classLevel,
}));

const modeOptions: SelectOption[] = [
  { label: "Online", value: "Online" },
  { label: "Offline", value: "Offline" },
];

function ResultSummary({
  resultCount,
  totalCount,
}: Pick<TuitionFiltersProps, "resultCount" | "totalCount">) {
  return (
    <p
      className="text-sm text-muted-foreground"
      aria-live="polite"
      aria-atomic="true"
    >
      <span className="font-semibold text-foreground">{resultCount}</span>{" "}
      {resultCount === 1 ? "tuition" : "tuitions"}
      {resultCount !== totalCount && (
        <span>
          {" "}
          of <span className="font-semibold text-foreground">{totalCount}</span>
        </span>
      )}{" "}
      found
    </p>
  );
}

function FilterSelect({
  label,
  placeholder,
  value,
  options,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
}) {
  return (
    <Select.Root
      items={options}
      value={value || null}
      onValueChange={(nextValue) => onChange(nextValue ?? "")}
    >
      <Select.Trigger
        aria-label={label}
        className="flex h-12 w-full min-w-0 items-center justify-between gap-2 rounded-full border border-input bg-card px-4 text-left text-sm font-medium text-foreground shadow-sm outline-none transition hover:border-primary/40 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
      >
        <Select.Value placeholder={placeholder} className="truncate" />
        <Select.Icon className="shrink-0 text-muted-foreground">
          <ChevronDown className="size-4" aria-hidden="true" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner className="z-[70] outline-none" sideOffset={5}>
          <Select.Popup className="mentor-public max-h-(--available-height) min-w-(--anchor-width) overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-2xl ring-1 ring-primary/10 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95">
            <Select.List className="max-h-72 overflow-y-auto p-1">
              {options.map((option) => (
                <Select.Item
                  key={option.value}
                  value={option.value}
                  className="relative flex cursor-default items-center rounded-xl py-2.5 pr-9 pl-3 text-sm outline-none select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50"
                >
                  <Select.ItemText>{option.label}</Select.ItemText>
                  <Select.ItemIndicator className="absolute right-3 inline-flex items-center justify-center">
                    <Check className="size-4" aria-hidden="true" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}

function FilterControls({
  filters,
  onFilterChange,
  onClear,
}: Pick<TuitionFiltersProps, "filters" | "onFilterChange" | "onClear">) {
  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-[minmax(220px,1.4fr)_repeat(3,minmax(145px,1fr))_auto]">
      <label className="relative block min-w-0">
        <span className="sr-only">Search tuitions</span>
        <Search
          className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-primary"
          aria-hidden="true"
        />
        <input
          type="search"
          value={filters.search}
          onChange={(event) => onFilterChange("search", event.target.value)}
          placeholder="Search subject, tutor, location..."
          className="h-12 w-full rounded-full border border-input bg-card pr-4 pl-11 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted-foreground hover:border-primary/35 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
        />
      </label>

      <FilterSelect
        label="Subject"
        placeholder="Any subject"
        value={filters.subject}
        options={subjectOptions}
        onChange={(value) => onFilterChange("subject", value)}
      />
      <FilterSelect
        label="Class level"
        placeholder="Any class level"
        value={filters.classLevel}
        options={classLevelOptions}
        onChange={(value) => onFilterChange("classLevel", value)}
      />
      <FilterSelect
        label="Mode"
        placeholder="Any mode"
        value={filters.mode}
        options={modeOptions}
        onChange={(value) => onFilterChange("mode", value)}
      />

      <Button
        type="button"
        variant="outline"
        disabled={!hasFilters}
        onClick={onClear}
        className="h-12 rounded-full px-5 font-bold"
      >
        <X className="size-4" aria-hidden="true" />
        Clear
      </Button>
    </div>
  );
}

export function TuitionFilters({
  filters,
  resultCount,
  totalCount,
  onFilterChange,
  onClear,
}: TuitionFiltersProps) {
  return (
    <>
      <div className="glass sticky top-24 z-30 hidden rounded-[1.75rem] border-primary/10 p-4 shadow-xl shadow-primary/10 lg:block">
        <FilterControls
          filters={filters}
          onFilterChange={onFilterChange}
          onClear={onClear}
        />
        <div className="mt-3 flex items-center justify-between border-t border-border/70 pt-3">
          <ResultSummary resultCount={resultCount} totalCount={totalCount} />
          <span className="text-xs text-muted-foreground">
            Filtered from approved listings
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 lg:hidden">
        <Sheet>
          <SheetTrigger
            render={
              <Button
                type="button"
                variant="outline"
                className="h-11 rounded-full px-4 font-semibold"
              />
            }
          >
            <SlidersHorizontal className="size-4" aria-hidden="true" />
            Filters
          </SheetTrigger>
          <SheetContent
            side="bottom"
            className="mentor-public max-h-[88dvh] rounded-t-[2rem] border-border bg-background px-0 pt-0 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
          >
            <SheetHeader className="border-b border-border px-5 py-5">
              <SheetTitle className="font-heading text-lg font-bold">
                Refine your search
              </SheetTitle>
              <SheetDescription>
                Choose the details that match your learning needs.
              </SheetDescription>
            </SheetHeader>
            <div className="space-y-5 overflow-y-auto px-5 py-5">
              <FilterControls
                filters={filters}
                onFilterChange={onFilterChange}
                onClear={onClear}
              />
              <SheetFooter className="p-0">
                <SheetClose
                  render={
                    <Button
                      type="button"
                      className="h-11 w-full rounded-full font-semibold"
                    />
                  }
                >
                  Show {resultCount} {resultCount === 1 ? "tuition" : "tuitions"}
                </SheetClose>
              </SheetFooter>
            </div>
          </SheetContent>
        </Sheet>
        <ResultSummary resultCount={resultCount} totalCount={totalCount} />
      </div>
    </>
  );
}
