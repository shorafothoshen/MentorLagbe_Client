import type { Key, ReactNode } from "react";

import { EmptyState } from "@/components/shared/EmptyState";
import { Shimmer } from "@/components/shared/Shimmer";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export type DataTableColumn<T extends object> = {
  key: keyof T;
  header: string;
  cell?: (row: T) => ReactNode;
  className?: string;
};

type DataTableProps<T extends object> = {
  title: string;
  columns: DataTableColumn<T>[];
  rows: readonly T[];
  getRowKey?: (row: T, index: number) => Key;
  isLoading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
};

const skeletonRowCount = 4;

function SkeletonLine({ className = "" }: { className?: string }) {
  return <Shimmer className={`block h-4 ${className}`} />;
}

function renderCell<T extends object>(
  column: DataTableColumn<T>,
  row: T,
): ReactNode {
  if (column.cell) {
    return column.cell(row);
  }

  const value = row[column.key];
  return value == null ? "—" : String(value);
}

export function DataTable<T extends object>({
  title,
  columns,
  rows,
  getRowKey,
  isLoading = false,
  emptyTitle = "No records yet",
  emptyDescription = "There is nothing to show here right now.",
}: DataTableProps<T>) {
  const showEmptyState = !isLoading && rows.length === 0;

  return (
    <section
      aria-busy={isLoading}
      className="dashboard-card mt-7 overflow-hidden"
    >
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 bg-secondary/35 px-5 py-4 sm:px-6">
        <h2 className="font-heading text-base font-bold tracking-tight text-foreground">
          {title}
        </h2>
        {!isLoading && (
          <span className="rounded-full border border-primary/15 bg-accent/40 px-3 py-1 text-xs font-bold text-accent-foreground">
            {rows.length} {rows.length === 1 ? "record" : "records"}
          </span>
        )}
      </header>

      <div className="hidden md:block">
        <Table>
          <TableHeader>
            <TableRow className="bg-secondary/55 hover:bg-secondary/55">
              {columns.map((column) => (
                <TableHead
                  key={String(column.key)}
                  className={`h-11 text-[11px] font-bold tracking-[0.1em] text-muted-foreground uppercase ${column.className ?? ""}`}
                >
                  {column.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading
              ? Array.from({ length: skeletonRowCount }, (_, rowIndex) => (
                  <TableRow key={`skeleton-${rowIndex}`}>
                    {columns.map((column, columnIndex) => (
                      <TableCell key={String(column.key)}>
                        <SkeletonLine
                          className={
                            columnIndex === 0 ? "w-3/4" : "w-1/2"
                          }
                        />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              : rows.map((row, rowIndex) => (
                  <TableRow
                    key={getRowKey?.(row, rowIndex) ?? rowIndex}
                    className="transition-colors hover:bg-primary/[0.04]"
                  >
                    {columns.map((column) => (
                      <TableCell
                        key={String(column.key)}
                        className={column.className}
                      >
                        {renderCell(column, row)}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
            {showEmptyState && (
              <TableRow>
                <TableCell colSpan={columns.length} className="p-5">
                  <EmptyState
                    title={emptyTitle}
                    description={emptyDescription}
                    className="border-0 bg-transparent py-8 shadow-none"
                  />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="space-y-3 p-4 md:hidden">
        {isLoading
          ? Array.from({ length: skeletonRowCount }, (_, rowIndex) => (
              <div
                key={`mobile-skeleton-${rowIndex}`}
                aria-hidden="true"
                className="space-y-3 rounded-[1.25rem] border border-border/80 bg-background/70 p-4"
              >
                {columns.map((column, columnIndex) => (
                  <div
                    key={String(column.key)}
                    className="flex items-center justify-between gap-4"
                  >
                    <SkeletonLine className="w-1/3" />
                    <SkeletonLine
                      className={columnIndex === 0 ? "w-1/2" : "w-1/3"}
                    />
                  </div>
                ))}
              </div>
            ))
          : rows.map((row, rowIndex) => (
              <article
                key={getRowKey?.(row, rowIndex) ?? rowIndex}
                className="rounded-[1.25rem] border border-border/80 bg-background/80 p-4 shadow-sm"
              >
                <dl className="space-y-3">
                  {columns.map((column, columnIndex) => (
                    <div
                      key={String(column.key)}
                      className={`flex items-start justify-between gap-4 ${
                        columnIndex === 0
                          ? "border-b border-border/70 pb-3"
                          : ""
                      }`}
                    >
                      <dt className="shrink-0 pt-0.5 text-xs font-medium text-muted-foreground">
                        {column.header}
                      </dt>
                      <dd
                        className={`min-w-0 text-right text-sm ${
                          columnIndex === 0
                            ? "font-semibold text-foreground"
                            : "text-foreground"
                        }`}
                      >
                        {renderCell(column, row)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
        {showEmptyState && (
          <EmptyState
            title={emptyTitle}
            description={emptyDescription}
            className="border-0 bg-transparent py-8 shadow-none"
          />
        )}
      </div>
    </section>
  );
}
