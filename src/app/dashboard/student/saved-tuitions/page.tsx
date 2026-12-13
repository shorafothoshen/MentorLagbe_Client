"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";

import { EmptyState } from "@/components/shared/EmptyState";
import { TuitionCard } from "@/components/tuition/TuitionCard";
import { Button } from "@/components/ui/Button";
import { getBookmarks, removeBookmark } from "@/lib/api";
import type { Tuition } from "@/types/tuition";

export default function SavedTuitionsPage() {
  const [savedTuitions, setSavedTuitions] = useState<Tuition[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void getBookmarks()
      .then((tuitions) => {
        if (active) setSavedTuitions(tuitions);
      })
      .catch((error: unknown) => {
        if (active) {
          setLoadError(
            error instanceof Error ? error.message : "Could not load bookmarks.",
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const removeSavedTuition = async (tuition: Tuition) => {
    try {
      await removeBookmark(tuition._id);
      setSavedTuitions((current) =>
        current.filter((item) => item._id !== tuition._id),
      );
      toast.success("Removed from saved tuitions");
    } catch (error) {
      toast.error("Could not remove this tuition", {
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    }
  };

  return (
    <>
      <h1 className="dashboard-title">Saved tuitions</h1>
      <p className="dashboard-subtitle mt-2">
        Revisit the tuition opportunities you bookmarked.
      </p>

      {loadError && (
        <p role="alert" className="dashboard-alert mt-6">
          {loadError}
        </p>
      )}
      {savedTuitions.length > 0 ? (
        <div className="mt-6 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {savedTuitions.map((savedTuition) => (
            <TuitionCard
              key={savedTuition._id}
              tuition={savedTuition}
              variant="dashboard"
              onRemoveSaved={() => void removeSavedTuition(savedTuition)}
            />
          ))}
        </div>
      ) : isLoading ? (
        <p className="dashboard-soft-panel mt-6 border-dashed p-8 text-center text-sm font-medium text-muted-foreground">
          Loading saved tuitions…
        </p>
      ) : (
        <div className="mt-6">
          <EmptyState
            title="No saved tuitions"
            description="Browse tuition listings and bookmark opportunities you would like to revisit."
            action={
              <Button
                render={<Link href="/tuitions" />}
                nativeButton={false}
                className="h-10 rounded-full px-5 font-bold shadow-lg shadow-primary/15"
              >
                Browse tuitions
              </Button>
            }
          />
        </div>
      )}
    </>
  );
}
