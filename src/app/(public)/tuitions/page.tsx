"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SearchX } from "lucide-react";

import { Pagination } from "@/components/tuition/Pagination";
import {
  TuitionFilters,
  type TuitionFilterValues,
} from "@/components/tuition/TuitionFilters";
import { TuitionCard } from "@/components/tuition/TuitionCard";
import { Button } from "@/components/ui/Button";
import { MOCK_TUITIONS } from "@/lib/mock-data";

const RESULTS_PER_PAGE = 9;
const INITIAL_FILTERS: TuitionFilterValues = {
  search: "",
  subject: "",
  classLevel: "",
  mode: "",
};

const approvedTuitions = MOCK_TUITIONS.filter(
  (tuition) => tuition.isActive && tuition.approvalStatus === "Approved"
);

export default function TuitionsPage() {
  const [filters, setFilters] =
    useState<TuitionFilterValues>(INITIAL_FILTERS);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion ?? false;

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(filters.search.trim().toLowerCase());
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [filters.search]);

  const filteredTuitions = useMemo(() => {
    return approvedTuitions.filter((tuition) => {
      const searchMatches =
        !debouncedSearch ||
        [
          tuition.title,
          tuition.subject,
          tuition.classLevel,
          tuition.location,
          tuition.tutorName,
        ]
          .join(" ")
          .toLowerCase()
          .includes(debouncedSearch);

      return (
        searchMatches &&
        (!filters.subject || tuition.subject === filters.subject) &&
        (!filters.classLevel || tuition.classLevel === filters.classLevel) &&
        (!filters.mode || tuition.mode === filters.mode)
      );
    });
  }, [
    debouncedSearch,
    filters.classLevel,
    filters.mode,
    filters.subject,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTuitions.length / RESULTS_PER_PAGE)
  );
  const visibleTuitions = filteredTuitions.slice(
    (currentPage - 1) * RESULTS_PER_PAGE,
    currentPage * RESULTS_PER_PAGE
  );

  const handleFilterChange = (
    key: keyof TuitionFilterValues,
    value: string
  ) => {
    setFilters((currentFilters) => ({
      ...currentFilters,
      [key]: value,
    }));
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setFilters(INITIAL_FILTERS);
    setDebouncedSearch("");
    setCurrentPage(1);
  };

  const cardTransition = reduceMotion
    ? { duration: 0 }
    : {
        layout: { duration: 0.28, ease: "easeOut" as const },
        opacity: { duration: 0.2 },
        y: { duration: 0.2, ease: "easeOut" as const },
        scale: { duration: 0.2 },
      };

  return (
    <>
      <header className="relative isolate overflow-hidden border-b border-border/70 bg-aurora bg-dot-grid">
        <div className="page-wrap py-12 md:py-16">
          <span className="inline-flex items-center rounded-full border border-primary/15 bg-background/75 px-3 py-1 text-xs font-semibold tracking-wide text-primary shadow-sm backdrop-blur">
            Browse opportunities
          </span>
          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Find a tuition that fits your goals.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Explore approved opportunities and connect with tutors across
            Bangladesh.
          </p>
        </div>
      </header>

      <section
        className="page-wrap py-7 pb-16 sm:py-9"
        aria-label="Tuition listings"
      >
        <TuitionFilters
          filters={filters}
          resultCount={filteredTuitions.length}
          totalCount={approvedTuitions.length}
          onFilterChange={handleFilterChange}
          onClear={clearFilters}
        />

        <div className="mt-6">
          <div className="grid grid-cols-1 auto-rows-fr gap-5 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence initial={false} mode="popLayout">
              {visibleTuitions.length > 0 ? (
                visibleTuitions.map((tuition) => (
                  <motion.div
                    key={tuition._id}
                    layout={!reduceMotion}
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, y: 12, scale: 0.98 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      reduceMotion
                        ? undefined
                        : { opacity: 0, y: 8, scale: 0.98 }
                    }
                    transition={cardTransition}
                    className="h-full"
                  >
                    <TuitionCard tuition={tuition} />
                  </motion.div>
                ))
              ) : (
                <motion.div
                  key="empty"
                  layout={!reduceMotion}
                  initial={
                    reduceMotion ? false : { opacity: 0, y: 10, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    reduceMotion
                      ? undefined
                      : { opacity: 0, y: -8, scale: 0.98 }
                  }
                  transition={cardTransition}
                  className="col-span-full flex min-h-72 flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/60 px-6 py-10 text-center"
                >
                  <span className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">
                    <SearchX className="size-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-heading text-xl font-bold text-foreground">
                    No matching tuitions
                  </h2>
                  <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                    Try changing your search or filters to see more approved
                    opportunities.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={clearFilters}
                    className="mt-5 h-10 rounded-full px-5 font-semibold"
                  >
                    Clear filters
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {filteredTuitions.length > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </section>
    </>
  );
}
