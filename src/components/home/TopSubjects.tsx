import Link from "next/link";
import {
  ArrowUpRight,
  Atom,
  Calculator,
  ChartPie,
  Code2,
  Dna,
  FlaskConical,
  Headphones,
  Languages,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import { StaggerGroup } from "@/components/shared/StaggerGroup";
import { StaggerItem } from "@/components/shared/StaggerItem";
import { SUBJECTS } from "@/types/tuition";
import type { TuitionSubject } from "@/types/tuition";

type SubjectCardConfig = {
  Icon: LucideIcon;
  tint: string;
  featured?: boolean;
  description?: string;
};

const SUBJECT_CARD_CONFIG: Record<TuitionSubject, SubjectCardConfig> = {
  Math: {
    Icon: Calculator,
    tint: "bg-primary/10 text-primary",
    featured: true,
    description: "Build confidence from core concepts to exam prep.",
  },
  Physics: {
    Icon: Atom,
    tint: "bg-secondary text-secondary-foreground",
  },
  Chemistry: {
    Icon: FlaskConical,
    tint: "bg-accent/25 text-accent-foreground",
  },
  Biology: {
    Icon: Dna,
    tint: "bg-primary/10 text-primary",
  },
  English: {
    Icon: Languages,
    tint: "bg-muted text-muted-foreground",
  },
  Programming: {
    Icon: Code2,
    tint: "bg-secondary text-secondary-foreground",
    featured: true,
    description: "Learn practical skills through hands-on mentorship.",
  },
  IELTS: {
    Icon: Headphones,
    tint: "bg-accent/25 text-accent-foreground",
  },
  Accounting: {
    Icon: ChartPie,
    tint: "bg-primary/10 text-primary",
  },
};

export function TopSubjects() {
  return (
    <section className="page-wrap section-space pt-10 sm:pt-14">
      <SectionHeading
        eyebrow="Explore every subject"
        title="A guide for every subject."
        description="Find the right tutor or mentorship batch for what you want to learn next."
      />

      <StaggerGroup
        staggerDelay={80}
        className="mt-9 grid-cols-2 auto-rows-[154px] gap-3 sm:gap-4 lg:grid-cols-4 lg:auto-rows-[168px]"
      >
        {SUBJECTS.map((subject) => {
          const { Icon, tint, featured, description } =
            SUBJECT_CARD_CONFIG[subject];
          const href = `/tuitions?subject=${encodeURIComponent(subject)}`;

          return (
            <StaggerItem
              key={subject}
              className={
                featured
                  ? "col-span-2 min-h-[175px] lg:min-h-0"
                  : "min-h-[150px]"
              }
            >
              <SpotlightCard
                className={
                  featured
                    ? "group/card rounded-[1.65rem] border-primary/20 bg-gradient-to-br from-card to-secondary/70 shadow-md shadow-primary/5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10"
                    : "group/card rounded-[1.65rem] shadow-sm hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10"
                }
              >
                <Link
                  href={href}
                  className="group flex h-full flex-col rounded-[inherit] p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset sm:p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`grid size-11 place-items-center rounded-2xl ${tint}`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    {featured && (
                      <span className="rounded-full border border-primary/15 bg-primary/5 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-primary sm:text-xs">
                        FEATURED
                      </span>
                    )}
                    <ArrowUpRight
                      className="ml-auto size-4 shrink-0 -translate-x-1 translate-y-1 text-primary opacity-100 transition-all duration-200 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 md:translate-x-1 md:translate-y-1 md:opacity-0 motion-reduce:transform-none motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-auto">
                    <h3
                      className={
                        featured
                          ? "font-heading text-lg font-bold tracking-tight text-foreground sm:text-xl"
                          : "font-heading text-base font-bold tracking-tight text-foreground sm:text-lg"
                      }
                    >
                      {subject}
                    </h3>
                    {description && (
                      <p className="mt-1 hidden max-w-sm text-sm leading-5 text-muted-foreground sm:block">
                        {description}
                      </p>
                    )}
                    <p className="mt-1.5 text-xs font-medium text-muted-foreground sm:text-sm">
                      120+ tutors
                    </p>
                  </div>
                </Link>
              </SpotlightCard>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </section>
  );
}
