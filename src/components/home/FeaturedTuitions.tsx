import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { StaggerGroup } from "@/components/shared/StaggerGroup";
import { StaggerItem } from "@/components/shared/StaggerItem";
import { Skeleton } from "@/components/ui/skeleton";
import { TuitionCard } from "@/components/tuition/TuitionCard";
import { MOCK_TUITIONS } from "@/lib/mock-data";

const latestTuitions = [...MOCK_TUITIONS]
  .sort(
    (first, second) =>
      new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime()
  )
  .slice(0, 6);

export function FeaturedTuitions() {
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
          className="group inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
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
        {latestTuitions.map((tuition) => (
          <StaggerItem key={tuition._id} className="h-full">
            <TuitionCard tuition={tuition} />
          </StaggerItem>
        ))}
      </StaggerGroup>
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
            className="h-full overflow-hidden rounded-2xl border border-border bg-card"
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
