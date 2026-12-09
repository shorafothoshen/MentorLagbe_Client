"use client";

import Image from "next/image";
import Link from "next/link";
import { BookmarkMinus, MapPin } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import { MOCK_TUITIONS, MOCK_USERS } from "@/lib/mock-data";
import type { Tuition } from "@/types/tuition";

export type LegacyTuitionCardData = {
  title: string;
  tutor: string;
  subject: string;
  location: string;
  rate: string;
  initials: string;
};

export type TuitionCardData = Tuition | LegacyTuitionCardData;

function isTuition(tuition: TuitionCardData): tuition is Tuition {
  return "monthlyFee" in tuition;
}

function getLegacyClassLevel(title: string) {
  return title.match(/\b(?:Class\s+\d+|HSC|Admission|University|IELTS)\b/i)?.[0]
    ?? "All levels";
}

export function TuitionCard({
  tuition,
  onRemoveSaved,
}: {
  tuition: TuitionCardData;
  onRemoveSaved?: () => void;
}) {
  const detailedTuition = isTuition(tuition);
  const tutorName = detailedTuition ? tuition.tutorName : tuition.tutor;
  const tutorImage = MOCK_USERS.find((user) => user.name === tutorName)?.avatarImage;
  const initials = detailedTuition
    ? tutorName
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase()
    : tuition.initials;
  const classLevel = detailedTuition
    ? tuition.classLevel
    : getLegacyClassLevel(tuition.title);
  const mode = detailedTuition
    ? tuition.mode
    : tuition.location.toLowerCase() === "online"
      ? "Online"
      : "Offline";
  const monthlyFee = detailedTuition
    ? tuition.monthlyFee
    : Number(tuition.rate.replace(/[^\d]/g, "")) || 0;
  const bannerImage = detailedTuition
    ? tuition.bannerImage
    : MOCK_TUITIONS[0].bannerImage;
  const detailHref = detailedTuition
    ? `/tuitions/${tuition._id}`
    : "/tuitions/demo";

  return (
    <SpotlightCard className="group/card h-full overflow-hidden">
      <article className="flex h-full flex-col">
        <div className="group/image relative aspect-video overflow-hidden bg-muted">
          <Image
            src={bannerImage}
            alt={detailedTuition ? tuition.title : `${tuition.subject} tuition`}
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
        </div>

        <div className="flex flex-1 flex-col p-5">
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
            {tutorImage ? (
              <Image
                src={tutorImage}
                alt=""
                width={36}
                height={36}
                unoptimized
                className="size-9 rounded-full border border-border object-cover"
              />
            ) : (
              <span
                aria-hidden="true"
                className="grid size-9 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary"
              >
                {initials}
              </span>
            )}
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
              {detailedTuition && (
                <p className="shrink-0 text-xs text-muted-foreground">
                  {tuition.daysPerWeek} days / week
                </p>
              )}
            </div>

            <Button
              render={<Link href={detailHref} />}
              nativeButton={false}
              variant="outline"
              className="h-11 w-full rounded-full border-border font-semibold text-foreground transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
            >
              View Details
            </Button>
          </div>
        </div>
      </article>
    </SpotlightCard>
  );
}
