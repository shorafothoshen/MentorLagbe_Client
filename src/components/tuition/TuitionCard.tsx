"use client";

import Image from "next/image";
import Link from "next/link";
import { BookmarkCheck, BookmarkMinus, BookmarkPlus, MapPin } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import type { Tuition } from "@/types/tuition";

export function TuitionCard({
  tuition,
  onRemoveSaved,
  onSave,
  isSaved = false,
  variant = "default",
}: {
  tuition: Tuition;
  onRemoveSaved?: () => void;
  onSave?: () => void;
  isSaved?: boolean;
  variant?: "default" | "public" | "dashboard";
}) {
  const isPublic = variant !== "default";
  const tutorName = tuition.tutorName;
  const initials = tutorName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const classLevel = tuition.classLevel;
  const mode = tuition.mode;
  const monthlyFee = tuition.monthlyFee;
  const bannerImage = tuition.bannerImage;
  const detailHref = `/tuitions/${tuition._id}`;

  return (
    <SpotlightCard
      className={
        isPublic
          ? "group/card h-full overflow-hidden rounded-[1.75rem] border-primary/10 shadow-md shadow-primary/5 hover:border-primary/35 hover:shadow-2xl hover:shadow-primary/15"
          : "group/card h-full overflow-hidden"
      }
    >
      <article className="flex h-full flex-col">
        <div className="group/image relative aspect-video overflow-hidden bg-muted">
          <Image
            src={bannerImage}
            alt={tuition.title}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover/card:scale-105 motion-reduce:transition-none"
          />
          <span className="absolute left-3 top-3 rounded-full border border-border/60 bg-background/85 px-3 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur-md">
            {mode}
          </span>
          <span className="absolute right-3 top-3 rounded-full bg-accent/90 px-3 py-1 text-xs font-semibold text-accent-foreground shadow-sm backdrop-blur-md">
            {tuition.subject}
          </span>
          {onRemoveSaved && (
            <button
              type="button"
              aria-label={`Remove ${tuition.title} from saved tuitions`}
              title="Remove from saved tuitions"
              onClick={onRemoveSaved}
              className="absolute right-3 bottom-3 z-10 grid size-9 place-items-center rounded-full border border-border/70 bg-background/90 text-foreground shadow-md backdrop-blur transition-colors hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <BookmarkMinus className="size-4" aria-hidden="true" />
            </button>
          )}
          {onSave && (
            <button
              type="button"
              aria-label={
                isSaved
                  ? `${tuition.title} is saved`
                  : `Save ${tuition.title}`
              }
              title={isSaved ? "Tuition saved" : "Save tuition"}
              disabled={isSaved}
              onClick={onSave}
              className="absolute right-3 bottom-3 z-10 grid size-9 place-items-center rounded-full border border-border/70 bg-background/90 text-foreground shadow-md backdrop-blur transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default disabled:text-primary"
            >
              {isSaved ? (
                <BookmarkCheck className="size-4" aria-hidden="true" />
              ) : (
                <BookmarkPlus className="size-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>

        <div className={isPublic ? "flex flex-1 flex-col p-5 sm:p-6" : "flex flex-1 flex-col p-5"}>
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
              {classLevel}
            </span>
            <span className="inline-flex min-w-0 items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {tuition.location}
              </span>
            </span>
          </div>

          <h2 className="mt-4 line-clamp-2 min-h-12 font-heading text-lg font-bold leading-6 tracking-tight text-foreground">
            {tuition.title}
          </h2>

          <div className="mt-4 flex items-center gap-3">
            <span
              aria-hidden="true"
              className={
              isPublic
                ? "grid size-11 place-items-center rounded-2xl bg-accent text-xs font-extrabold text-accent-foreground shadow-sm"
                : "grid size-9 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary"
            }
            >
              {initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">
                {tutorName}
              </p>
              <p className="text-xs text-muted-foreground">Tutor</p>
            </div>
          </div>

          <div className="mt-auto pt-5">
            <div className="mb-4 flex items-end justify-between gap-3 border-t border-border pt-4">
              <div>
                <p className="text-xs text-muted-foreground">Monthly fee</p>
                <p className="mt-1 text-lg font-bold tracking-tight text-primary">
                  ৳ {new Intl.NumberFormat("en-BD").format(monthlyFee)}
                  <span className="ml-1 text-xs font-medium text-muted-foreground">
                    / month
                  </span>
                </p>
              </div>
              <p className="shrink-0 text-xs text-muted-foreground">
                {tuition.daysPerWeek} days / week
              </p>
            </div>

            <Button
              render={<Link href={detailHref} />}
              nativeButton={false}
              variant="outline"
              className={
              isPublic
                ? "h-11 w-full rounded-full border-primary/25 bg-primary/5 font-bold text-primary transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
                : "h-11 w-full rounded-full border-border font-semibold text-foreground transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
            }
            >
              View Details
            </Button>
          </div>
        </div>
      </article>
    </SpotlightCard>
  );
}
