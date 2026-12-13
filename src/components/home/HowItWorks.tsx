"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ClipboardCheck,
  GraduationCap,
  Search,
  UserRoundPlus,
} from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";

type Step = {
  number: string;
  title: string;
  description: string;
  Icon: LucideIcon;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Create account",
    description:
      "Set up your student or tutor profile and tell us a little about your goals.",
    Icon: UserRoundPlus,
  },
  {
    number: "02",
    title: "Search or post a tuition",
    description:
      "Find a tutor by subject and location, or post the tuition opportunity you need.",
    Icon: Search,
  },
  {
    number: "03",
    title: "Apply or manage applicants",
    description:
      "Students apply to the right opportunities while tutors review interested learners.",
    Icon: ClipboardCheck,
  },
  {
    number: "04",
    title: "Learn and grow",
    description:
      "Connect, start learning, and make steady progress toward your goals.",
    Icon: GraduationCap,
  },
];

function StepCard({ step }: { step: Step }) {
  const { Icon } = step;

  return (
    <div className="glass flex h-full flex-col rounded-[1.65rem] border-primary/15 p-5 shadow-md shadow-primary/5 transition duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl hover:shadow-primary/10 motion-reduce:transform-none sm:p-6">
      <span className="mb-5 grid size-12 place-items-center rounded-2xl bg-accent text-accent-foreground shadow-md shadow-primary/10">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h3 className="font-heading text-lg font-bold tracking-tight text-foreground">
        {step.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {step.description}
      </p>
    </div>
  );
}

function StepNumber({
  step,
  index,
  progress,
}: {
  step: Step;
  index: number;
  progress: number;
}) {
  const isActive = progress >= (index + 1) / steps.length;

  return (
    <span
      aria-hidden="true"
      data-active={isActive}
      className="absolute left-0 top-0 z-10 grid size-11 scale-75 place-items-center rounded-full border-2 border-border bg-card font-heading text-xs font-extrabold text-muted-foreground opacity-0 shadow-sm transition-[transform,opacity,color,border-color] duration-300 ease-out data-[active=true]:scale-100 data-[active=true]:border-primary data-[active=true]:bg-primary data-[active=true]:text-primary-foreground data-[active=true]:opacity-100 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none md:left-1/2 md:-translate-x-1/2"
      style={{ transitionDelay: `${index * 70}ms` }}
    >
      {step.number}
    </span>
  );
}

export function HowItWorks() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const gradientId = useId().replace(/:/g, "");

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let frameId = 0;

    const updateProgress = () => {
      frameId = 0;

      if (reducedMotion.matches) {
        setProgress(1);
        return;
      }

      const timeline = timelineRef.current;
      if (!timeline) return;

      const { top, height } = timeline.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const start = viewportHeight * 0.82;
      const end = viewportHeight * 0.18 - height;
      const nextProgress = Math.min(
        1,
        Math.max(0, (start - top) / (start - end))
      );

      setProgress((current) =>
        Math.abs(current - nextProgress) > 0.004 ? nextProgress : current
      );
    };

    const scheduleUpdate = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(updateProgress);
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    reducedMotion.addEventListener("change", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const dashOffset = 1 - progress;

  return (
    <section className="page-wrap section-space" aria-label="How it works">
      <SectionHeading
        eyebrow="A simple start"
        title="Four steps to your next big step."
        description="Whether you are looking for a tutor or ready to teach, MentorLagbe makes it easy to get started."
        align="center"
      />

      <div ref={timelineRef} className="relative mt-12">
        <div className="relative hidden md:block">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] top-[1.375rem] h-0.5 w-3/4 overflow-visible"
            viewBox="0 0 1000 2"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient
                id={`${gradientId}-desktop`}
                x1="0"
                y1="0"
                x2="1"
                y2="0"
              >
                <stop offset="0%" stopColor="var(--primary)" />
                <stop offset="100%" stopColor="var(--accent)" />
              </linearGradient>
            </defs>
            <path
              d="M 0 1 H 1000"
              pathLength="1"
              fill="none"
              stroke="var(--border)"
              strokeWidth="2"
            />
            <path
              d="M 0 1 H 1000"
              pathLength="1"
              fill="none"
              stroke={`url(#${gradientId}-desktop)`}
              strokeWidth="2"
              strokeDasharray="1"
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
            />
          </svg>

          <div className="grid grid-cols-4 gap-4">
            {steps.map((step, index) => (
              <article key={step.number} className="relative h-full pt-[4.25rem]">
                <StepNumber step={step} index={index} progress={progress} />
                <StepCard step={step} />
              </article>
            ))}
          </div>
        </div>

        <div className="relative flex flex-col gap-4 md:hidden">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 left-[21px] top-5 w-0.5 overflow-visible"
            viewBox="0 0 2 1000"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient
                id={`${gradientId}-mobile`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="var(--primary)" />
                <stop offset="100%" stopColor="var(--accent)" />
              </linearGradient>
            </defs>
            <path
              d="M 1 0 V 1000"
              pathLength="1"
              fill="none"
              stroke="var(--border)"
              strokeWidth="2"
            />
            <path
              d="M 1 0 V 1000"
              pathLength="1"
              fill="none"
              stroke={`url(#${gradientId}-mobile)`}
              strokeWidth="2"
              strokeDasharray="1"
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
            />
          </svg>

          {steps.map((step, index) => (
            <article
              key={step.number}
              className="relative min-w-0 pl-14"
            >
              <StepNumber step={step} index={index} progress={progress} />
              <StepCard step={step} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
