"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/Button";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  return (
    <nav
      aria-label="Tuition pagination"
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      <Button
        type="button"
        variant="outline"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="h-11 rounded-full border-primary/20 bg-card px-3 font-semibold shadow-sm hover:border-primary/40 hover:bg-primary/5 hover:text-primary sm:px-4"
      >
        <ChevronLeft className="size-4" aria-hidden="true" />
        <span className="hidden sm:inline">Previous</span>
        <span className="sr-only sm:hidden">Previous page</span>
      </Button>

      <div className="flex items-center gap-1.5">
        {Array.from({ length: totalPages }, (_, index) => {
          const page = index + 1;
          const isCurrent = page === currentPage;

          return (
            <Button
              key={page}
              type="button"
              variant={isCurrent ? "default" : "outline"}
              aria-current={isCurrent ? "page" : undefined}
              aria-label={`Page ${page}`}
              onClick={() => onPageChange(page)}
              className={isCurrent ? "size-11 rounded-full bg-primary p-0 font-bold text-primary-foreground shadow-md shadow-primary/25" : "size-11 rounded-full border-primary/20 bg-card p-0 font-semibold shadow-sm hover:border-primary/40 hover:bg-primary/5 hover:text-primary"}
            >
              {page}
            </Button>
          );
        })}
      </div>

      <Button
        type="button"
        variant="outline"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="h-11 rounded-full border-primary/20 bg-card px-3 font-semibold shadow-sm hover:border-primary/40 hover:bg-primary/5 hover:text-primary sm:px-4"
      >
        <span className="hidden sm:inline">Next</span>
        <span className="sr-only sm:hidden">Next page</span>
        <ChevronRight className="size-4" aria-hidden="true" />
      </Button>
    </nav>
  );
}
