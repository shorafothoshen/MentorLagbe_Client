"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SearchX } from "lucide-react";

import { Pagination } from "@/components/tuition/Pagination";
import {
  TuitionFilters,
  type TuitionFilterValues,
} from "@/components/tuition/TuitionFilters";
import { TuitionCard } from "@/components/tuition/TuitionCard";
import { Button } from "@/components/ui/Button";
import { addBookmark, getTuitions } from "@/lib/api";
import { toast } from "sonner";
import type { Tuition } from "@/types/tuition";

const RESULTS_PER_PAGE = 9;
const INITIAL_FILTERS: TuitionFilterValues = {
  search: "",
  subject: "",
  classLevel: "",
  mode: "",
};

export default function TuitionsPage() {
  const [filters, setFilters] =
    useState<TuitionFilterValues>(INITIAL_FILTERS);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [tuitions, setTuitions] = useState<Tuition[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [savedTuitionIds, setSavedTuitionIds] = useState<string[]>([]);
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion ?? false;

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(filters.search.trim().toLowerCase());
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [filters.search]);

  useEffect(() => {
    const controller = new AbortController();
    void getTuitions(
      {
        search: debouncedSearch,
        subject: filters.subject,
        classLevel: filters.classLevel,
        mode: filters.mode,
        page: currentPage,
        limit: RESULTS_PER_PAGE,
      },
      controller.signal,
    )
      .then((result) => {
        setTuitions(result.items);
        setTotalCount(result.pagination.total);
        setTotalPages(Math.max(result.pagination.totalPages, 1));
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setLoadError(
          error instanceof Error ? error.message : "Could not load tuitions.",
        );
        setTuitions([]);
        setTotalCount(0);
        setTotalPages(1);
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [
    currentPage,
    debouncedSearch,
    filters.classLevel,
    filters.mode,
    filters.subject,
  ]);

  const handleFilterChange = (
    key: keyof TuitionFilterValues,
    value: string
  ) => {
    setIsLoading(true);
    setLoadError(null);
    setFilters((currentFilters) => ({
      ...currentFilters,
      [key]: value,
    }));
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setIsLoading(true);
    setLoadError(null);
    setFilters(INITIAL_FILTERS);
    setDebouncedSearch("");
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setIsLoading(true);
    setLoadError(null);
    setCurrentPage(page);
  };

  const handleSaveTuition = async (tuitionId: string) => {
    try {
      await addBookmark(tuitionId);
      setSavedTuitionIds((current) =>
        current.includes(tuitionId) ? current : [...current, tuitionId],
      );
      toast.success("Tuition saved");
    } catch (error) {
      toast.error("Could not save this tuition", {
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    }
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
      <header className="relative isolate overflow-hidden border-b border-primary/10 bg-aurora bg-dot-grid">
        <div className="page-wrap py-14 md:py-20">
          <span className="inline-flex items-center rounded-full border border-primary/15 bg-accent/70 px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-accent-foreground shadow-sm backdrop-blur">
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
          resultCount={totalCount}
          totalCount={totalCount}
          onFilterChange={handleFilterChange}
          onClear={clearFilters}
        />

        <div className="mt-6">
          <div className="grid grid-cols-1 auto-rows-fr gap-5 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence initial={false} mode="popLayout">
              {tuitions.length > 0 ? (
                tuitions.map((tuition) => (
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
                    <TuitionCard
                      variant="public"
                      tuition={tuition}
                      isSaved={savedTuitionIds.includes(tuition._id)}
                      onSave={() => void handleSaveTuition(tuition._id)}
                    />
                  </motion.div>
                ))
              ) : isLoading ? (
                <div className="mentor-card col-span-full border-dashed px-6 py-10 text-center text-sm text-muted-foreground">
                  Loading tuitions...
                </div>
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
                  className="mentor-card col-span-full flex min-h-72 flex-col items-center justify-center border-dashed px-6 py-10 text-center"
                >
                  <span className="grid size-14 place-items-center rounded-[1.25rem] bg-accent text-accent-foreground shadow-md shadow-primary/10">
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

          {loadError && (
            <p role="alert" className="mt-5 rounded-2xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">
              {loadError}
            </p>
          )}

          {totalCount > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </div>
      </section>
    </>
  );
}
