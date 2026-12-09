import Link from "next/link";
import {
  BadgeCheck,
  BookOpenCheck,
  CalendarDays,
  GraduationCap,
  Search,
  UsersRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { CtaBanner } from "@/components/home/CtaBanner";
import { HowItWorks } from "@/components/home/HowItWorks";
import { CountUp } from "@/components/shared/CountUp";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import { Button } from "@/components/ui/Button";

type Benefit = {
  title: string;
  description: string;
  Icon: LucideIcon;
  className?: string;
};

const benefits: Benefit[] = [
  {
    title: "Find a learning fit",
    description:
      "Explore tutors and tuition opportunities by subject, class level, and learning mode to find a good place to start.",
    Icon: Search,
    className: "md:col-span-2 lg:col-span-2",
  },
  {
    title: "Clear expectations",
    description:
      "Review the schedule, location, learning details, and monthly fee before getting in touch.",
    Icon: BookOpenCheck,
  },
  {
    title: "A welcoming community",
    description:
      "Students and tutors can create a profile and discover opportunities that suit their goals.",
    Icon: UsersRound,
  },
  {
    title: "Designed for tutors",
    description:
      "Share tuition opportunities and manage interested students from a dedicated tutor experience.",
    Icon: GraduationCap,
  },
  {
    title: "Make confident choices",
    description:
      "Use clear tutor and tuition information to compare options and decide what works for you.",
    Icon: BadgeCheck,
    className: "md:col-span-2 lg:col-span-2",
  },
  {
    title: "Flexible learning",
    description:
      "Choose between online and in-person tuition options based on your needs.",
    Icon: CalendarDays,
  },
];

const stats = [
  { label: "Verified tutors", value: 500, suffix: "+" },
  { label: "Happy students", value: 1200, suffix: "+" },
  { label: "Active tuitions", value: 250, suffix: "+" },
  { label: "Subjects", value: 8, suffix: "" },
];

function BenefitCard({ benefit }: { benefit: Benefit }) {
  const { Icon } = benefit;

  return (
    <SpotlightCard
      className={`min-h-56 p-5 sm:p-6 ${benefit.className ?? ""}`}
    >
      <span className="mb-5 grid size-11 place-items-center rounded-2xl bg-primary/10 text-primary">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h3 className="font-heading text-lg font-bold tracking-tight text-foreground sm:text-xl">
        {benefit.title}
      </h3>
      <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
        {benefit.description}
      </p>
    </SpotlightCard>
  );
}

export default function AboutPage() {
  return (
    <>
      <header className="relative isolate overflow-hidden pb-14 pt-28 sm:pb-20 sm:pt-36">
        <div
          aria-hidden="true"
          className="bg-aurora bg-dot-grid absolute inset-0 -z-10 opacity-60"
        />
        <div className="page-wrap">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-semibold tracking-wide text-primary">
              About MentorLagbe
            </span>
            <h1 className="mt-4 font-heading text-4xl leading-tight font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Better learning starts with the right connection.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              We bring students and tutors together with a simple way to
              discover learning opportunities, share goals, and take the next
              step.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                render={<Link href="/tuitions" />}
                nativeButton={false}
                className="h-11 rounded-full px-6 font-semibold"
              >
                Explore tuitions
              </Button>
              <Button
                render={<Link href="/sign-up?role=tutor" />}
                nativeButton={false}
                variant="outline"
                className="h-11 rounded-full px-6 font-semibold"
              >
                Join as a tutor
              </Button>
            </div>
          </div>
        </div>
      </header>

      <HowItWorks />

      <section
        className="page-wrap section-space"
        aria-label="Why choose MentorLagbe"
      >
        <SectionHeading
          eyebrow="Why MentorLagbe"
          title="A thoughtful way to find the right next step."
          description="Useful details and simple tools help learners and tutors make informed connections."
          align="center"
        />
        <div className="mt-10 grid auto-rows-fr gap-4 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <BenefitCard key={benefit.title} benefit={benefit} />
          ))}
        </div>
      </section>

      <section
        className="section-space pt-0"
        aria-label="MentorLagbe community at a glance"
      >
        <div className="page-wrap">
          <SectionHeading
            eyebrow="Our community"
            title="Growing through meaningful connections."
            description="A snapshot of the learners, tutors, and subjects in our community."
            align="center"
          />
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass flex min-h-32 flex-col justify-between rounded-2xl p-4 sm:min-h-36 sm:p-5"
              >
                <p className="text-xs font-semibold text-muted-foreground sm:text-sm">
                  {stat.label}
                </p>
                <CountUp
                  to={stat.value}
                  suffix={stat.suffix}
                  className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
