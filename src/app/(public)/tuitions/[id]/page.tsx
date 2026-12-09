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

import { ApplyModal } from "@/components/tuition/ApplyModal";
import { MOCK_TUITIONS, MOCK_USERS } from "@/lib/mock-data";
import type { UserRole } from "@/types/user";

const demoRole: UserRole | null = "student";

export default async function TuitionDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tuition = MOCK_TUITIONS.find((item) => item._id === id);

  if (!tuition) notFound();

  const tutor = MOCK_USERS.find((user) => user.name === tuition.tutorName);
  const tutorInitials = tuition.tutorName
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const monthlyFee = new Intl.NumberFormat("en-BD").format(tuition.monthlyFee);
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
          className="group inline-flex items-center gap-2 rounded-full text-sm font-semibold text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft
            className="size-4 transition-transform group-hover:-translate-x-1 motion-reduce:transition-none"
            aria-hidden="true"
          />
          All tuitions
        </Link>

        <div className="mt-5 grid items-start gap-7 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)] xl:gap-9">
          <div className="min-w-0 space-y-7">
            <article className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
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
                <span className="absolute bottom-4 left-4 rounded-full border border-background/50 bg-background/85 px-3 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur-md">
                  {tuition.mode}
                </span>
              </div>

              <div className="p-5 sm:p-7 lg:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-primary/15 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {tuition.approvalStatus}
                  </span>
                  <span className="rounded-full bg-accent/70 px-3 py-1 text-xs font-semibold text-accent-foreground">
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

            <section aria-labelledby="tuition-details-heading">
              <h2
                id="tuition-details-heading"
                className="font-heading text-xl font-bold tracking-tight text-foreground"
              >
                Tuition details
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {details.map(({ label, value, Icon }) => (
                  <div
                    key={label}
                    className="glass flex min-w-0 items-center gap-3 rounded-2xl p-4"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted-foreground">
                        {label}
                      </p>
                      <p className="mt-1 truncate text-sm font-semibold text-foreground">
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section
              className="rounded-3xl border border-border bg-card p-5 sm:p-7"
              aria-labelledby="about-tuition-heading"
            >
              <h2
                id="about-tuition-heading"
                className="font-heading text-xl font-bold tracking-tight text-foreground"
              >
                About this tuition
              </h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted-foreground sm:text-base">
                {tuition.description}
              </p>
            </section>

            <section
              className="glass rounded-3xl p-5 sm:p-7"
              aria-labelledby="tutor-profile-heading"
            >
              <p className="text-xs font-semibold tracking-wide text-primary">
                YOUR POTENTIAL TUTOR
              </p>
              <h2
                id="tutor-profile-heading"
                className="mt-2 font-heading text-xl font-bold tracking-tight text-foreground"
              >
                Meet the tutor
              </h2>
              <div className="mt-5 flex items-center gap-4">
                <div className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-full border border-border bg-primary/10 text-sm font-bold text-primary">
                  {tutor?.avatarImage ? (
                    <Image
                      src={tutor.avatarImage}
                      alt=""
                      fill
                      unoptimized
                      sizes="64px"
                      className="object-cover"
                    />
                  ) : (
                    tutorInitials
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-foreground">
                    {tuition.tutorName}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Tutor
                    {tutor?.location ? ` · ${tutor.location}` : ""}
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
            <div className="glass sticky top-24 rounded-3xl border border-border/80 p-6 shadow-lg shadow-foreground/5">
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
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-muted-foreground">Days per week</span>
                <span className="font-semibold text-foreground">
                  {tuition.daysPerWeek} days
                </span>
              </div>
              <ApplyModal
                tuition={tuition}
                role={demoRole}
                className="mt-6"
              />
              <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">
                No payment is needed to apply.
              </p>
            </div>
          </aside>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-background/90 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_color-mix(in_oklch,var(--foreground)_8%,transparent)] backdrop-blur-xl lg:hidden">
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
              role={demoRole}
              className="h-11 w-full rounded-full font-semibold"
            />
          </div>
        </div>
      </div>
    </>
  );
}
