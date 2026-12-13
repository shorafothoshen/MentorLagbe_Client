"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { z } from "zod";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { StaggerGroup } from "@/components/shared/StaggerGroup";
import { StaggerItem } from "@/components/shared/StaggerItem";
import { Skeleton } from "@/components/ui/skeleton";
import { TuitionCard } from "@/components/tuition/TuitionCard";
import { getFeaturedTuitions } from "@/lib/api";
import { CLASS_LEVELS, SUBJECTS, TUITION_MODES } from "@/types/tuition";
import type { Tuition } from "@/types/tuition";

const featuredTuitionsResponseSchema = z.object({
  success: z.literal(true),
  data: z.array(
    z.object({
      _id: z.string(),
      title: z.string(),
      subject: z.enum(SUBJECTS),
      classLevel: z.enum(CLASS_LEVELS),
      mode: z.enum(TUITION_MODES),
      location: z.string(),
      monthlyFee: z.number(),
      daysPerWeek: z.number(),
      bannerImage: z.string(),
      description: z.string(),
      tutorName: z.string(),
      tutorEmail: z.string(),
      approvalStatus: z.literal("Approved"),
      isActive: z.literal(true),
      createdAt: z.string(),
    }),
  ),
});

export function FeaturedTuitions() {
  const [tuitions, setTuitions] = useState<Tuition[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadTuitions = async () => {
      try {
        const data = await getFeaturedTuitions();
        if (controller.signal.aborted) return;
        const parsed = featuredTuitionsResponseSchema.safeParse({
          success: true,
          data,
        });
        if (!parsed.success) {
          throw new Error("The tuition service returned invalid data.");
        }

        setTuitions(parsed.data.data);
      } catch (error) {
        if (controller.signal.aborted) return;
        setLoadError(
          error instanceof Error
            ? error.message
            : "Could not load featured tuitions.",
        );
      }
    };

    void loadTuitions();
    return () => controller.abort();
  }, []);

  if (tuitions === null && loadError === null) {
    return <FeaturedTuitionsSkeleton />;
  }

  return (
    <section className="page-wrap section-space">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <SectionHeading
          eyebrow="Handpicked for you"
          title="Featured tuitions"
          description="Explore the latest opportunities from tutors across Bangladesh."
        />
        <Link
          href="/tuitions"
          className="group inline-flex h-11 items-center gap-2 rounded-full border border-primary/20 bg-card px-5 text-sm font-bold text-primary shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary hover:text-primary-foreground motion-reduce:transform-none"
        >
          View all
          <ArrowRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </Link>
      </div>

      <StaggerGroup
        staggerDelay={80}
        className="mt-8 grid-cols-1 auto-rows-fr gap-5 md:grid-cols-2 xl:grid-cols-3"
      >
        {tuitions?.map((tuition) => (
          <StaggerItem key={tuition._id} className="h-full">
            <TuitionCard tuition={tuition} variant="public" />
          </StaggerItem>
        ))}
      </StaggerGroup>
      {loadError && (
        <p role="alert" className="mt-8 rounded-2xl border border-destructive/20 bg-destructive/5 p-5 text-sm text-destructive">
          {loadError}
        </p>
      )}
      {tuitions?.length === 0 && (
        <p className="mt-8 rounded-2xl border border-dashed border-border bg-card/60 p-8 text-center text-sm text-muted-foreground">
          No approved tuitions are available yet.
        </p>
      )}
    </section>
  );
}

export function FeaturedTuitionsSkeleton() {
  return (
    <section
      className="page-wrap section-space"
      aria-label="Loading featured tuitions"
    >
      <div className="flex items-end justify-between gap-5">
        <div className="space-y-3">
          <Skeleton className="h-6 w-40 rounded-full" />
          <Skeleton className="h-10 w-64 max-w-full" />
          <Skeleton className="h-5 w-80 max-w-full" />
        </div>
        <Skeleton className="hidden h-10 w-28 rounded-full sm:block" />
      </div>
      <div className="mt-8 grid grid-cols-1 auto-rows-fr gap-5 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div
            key={index}
            className="mentor-card h-full overflow-hidden"
          >
            <Skeleton className="aspect-video w-full rounded-none" />
            <div className="space-y-4 p-5">
              <Skeleton className="h-5 w-28 rounded-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-9 w-36 rounded-full" />
              <Skeleton className="h-11 w-full rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
