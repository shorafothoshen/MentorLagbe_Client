import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  GraduationCap,
  MapPin,
  MonitorPlay,
} from "lucide-react";
import { z } from "zod";

import { ApplyModal } from "@/components/tuition/ApplyModal";
import { cn, formatMediumDate } from "@/lib/utils";
import { CLASS_LEVELS, SUBJECTS, TUITION_MODES } from "@/types/tuition";
import type { Tuition } from "@/types/tuition";

const tuitionSchema = z.object({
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
});

export default async function TuitionDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "");
  if (!apiBaseUrl) {
    throw new Error("Set NEXT_PUBLIC_API_BASE_URL in the client .env file.");
  }
  const response = await fetch(
    `${apiBaseUrl}/api/tuitions/${encodeURIComponent(id)}`,
    { cache: "no-store" },
  );
  if (response.status === 404) notFound();
  if (!response.ok) {
    throw new Error("Could not load this tuition from the API.");
  }
  const payload: unknown = await response.json();
  const data =
    typeof payload === "object" && payload !== null && "data" in payload
      ? payload.data
      : payload;
  const parsedTuition = tuitionSchema.safeParse(data);
  if (!parsedTuition.success) {
    throw new Error("The tuition API returned invalid data.");
  }
  const tuition: Tuition = parsedTuition.data;
  const tutorInitials = tuition.tutorName
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const monthlyFee = new Intl.NumberFormat("en-BD").format(tuition.monthlyFee);
  const isOnline = tuition.mode === "Online";
  const ModeIcon = isOnline ? MonitorPlay : MapPin;
  const postedDate = new Date(tuition.createdAt);
  const postedLabel = Number.isNaN(postedDate.getTime())
    ? null
    : formatMediumDate(tuition.createdAt);
  const details = [
    { label: "Subject", value: tuition.subject, Icon: BookOpen },
    { label: "Class level", value: tuition.classLevel, Icon: GraduationCap },
    {
      label: "Schedule",
      value: `${tuition.daysPerWeek} days per week`,
      Icon: CalendarDays,
    },
    { label: "Location", value: tuition.location, Icon: MapPin },
    { label: "Mode", value: tuition.mode, Icon: MonitorPlay },
  ];

  return (
    <>
      <div className="page-wrap pb-32 pt-7 sm:pb-36 sm:pt-9 lg:pb-16">
        <Link
          href="/tuitions"
          className="group inline-flex h-10 items-center gap-2 rounded-full border border-primary/15 bg-card px-4 text-sm font-bold text-primary shadow-sm transition hover:border-primary/35 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft
            className="size-4 transition-transform group-hover:-translate-x-1 motion-reduce:transition-none"
            aria-hidden="true"
          />
          All tuitions
        </Link>

        <div className="mt-5 grid items-start gap-7 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)] xl:gap-9">
          <div className="min-w-0 space-y-7">
            <article className="mentor-card overflow-hidden">
              <div className="relative aspect-video overflow-hidden bg-muted">
                <Image
                  src={tuition.bannerImage}
                  alt={tuition.title}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-full border border-white/40 bg-white/88 px-3.5 py-1.5 text-xs font-bold text-emerald-950 shadow-md backdrop-blur-md">
                  {tuition.mode}
                </span>
              </div>

              <div className="p-5 sm:p-7 lg:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-primary/15 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {tuition.approvalStatus}
                  </span>
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
                    {tuition.subject}
                  </span>
                  <span className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                    {tuition.classLevel}
                  </span>
                </div>

                <h1 className="mt-5 font-heading text-2xl leading-tight font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                  {tuition.title}
                </h1>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {tuition.location} <span aria-hidden="true">·</span>{" "}
                  {tuition.daysPerWeek} days per week{" "}
                  <span aria-hidden="true">·</span> ৳ {monthlyFee} / month
                </p>
              </div>
            </article>

            <section aria-labelledby="tuition-overview-heading" className="mentor-card p-5 sm:p-7 lg:p-8">
              <h2
                id="tuition-overview-heading"
                className="font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl"
              >
                Tuition overview
              </h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted-foreground sm:text-base">
                {tuition.description}
              </p>
              <dl className="mt-7 grid gap-3 sm:grid-cols-2">
                {details.map(({ label, value, Icon }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3.5 rounded-2xl border border-primary/10 bg-secondary/55 p-4"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-card text-primary shadow-sm">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs font-semibold text-muted-foreground">
                        {label}
                      </dt>
                      <dd className="mt-0.5 truncate text-sm font-bold text-foreground">
                        {value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </section>

            <section
              aria-labelledby="tutor-profile-heading"
            >
              <h2
                id="tutor-profile-heading"
                className="mt-2 font-heading text-xl font-bold tracking-tight text-foreground"
              >
                Meet the tutor
              </h2>
              <div className="mentor-soft-panel mt-5 flex items-center gap-4 rounded-[1.75rem] p-5 sm:p-7">
                <div className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-[1.35rem] border border-primary/15 bg-primary text-sm font-extrabold text-primary-foreground shadow-md shadow-primary/20">
                  {tutorInitials}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-foreground">
                    {tuition.tutorName}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Tutor
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                    <GraduationCap className="size-3.5" aria-hidden="true" />
                    MentorLagbe tutor
                  </span>
                </div>
              </div>
            </section>
          </div>

          <aside className="hidden lg:block">
            <div className="glass sticky top-24 rounded-[1.85rem] border-primary/15 p-6 shadow-xl shadow-primary/10 sm:p-7">
              <p className="text-sm font-semibold text-muted-foreground">
                Monthly fee
              </p>
              <p className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-primary">
                ৳ {monthlyFee}
                <span className="ml-1 text-sm font-medium text-muted-foreground">
                  / month
                </span>
              </p>
              <div className="my-5 border-t border-border/80" />

              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted-foreground">Mode</dt>
                  <dd>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
                        isOnline
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : "bg-amber-500/10 text-amber-600 dark:text-amber-400",
                      )}
                    >
                      <ModeIcon className="size-3.5" aria-hidden="true" />
                      {tuition.mode}
                    </span>
                  </dd>
                </div>
                <MetaRow
                  label="Location"
                  value={tuition.location || "Not specified"}
                />
                <MetaRow label="Class level" value={tuition.classLevel} />
                <MetaRow label="Subject" value={tuition.subject} />
                <MetaRow
                  label="Days per week"
                  value={`${tuition.daysPerWeek} days`}
                />
                {postedLabel && <MetaRow label="Posted on" value={postedLabel} />}
              </dl>

              <ApplyModal
                tuition={tuition}
                className="mt-6"
              />
              <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">
                {isOnline
                  ? "Online classes · no payment is needed to apply."
                  : "Classes at the tutor's location · no payment is needed to apply."}
              </p>
            </div>
          </aside>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-primary/15 bg-card/92 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-12px_32px_color-mix(in_oklch,var(--primary)_14%,transparent)] backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-muted-foreground">
              Monthly fee
            </p>
            <p className="truncate font-heading text-lg font-bold text-primary">
              ৳ {monthlyFee}
              <span className="ml-1 text-xs font-medium text-muted-foreground">
                / month
              </span>
            </p>
          </div>
          <div className="ml-auto w-[min(55%,220px)]">
            <ApplyModal
              tuition={tuition}
              className="h-11 w-full rounded-full font-semibold"
            />
          </div>
        </div>
      </div>
    </>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="shrink-0 text-muted-foreground">{label}</dt>
      <dd className="min-w-0 text-right font-semibold break-words text-foreground">
        {value}
      </dd>
    </div>
  );
}
