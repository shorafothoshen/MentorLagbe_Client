import {
  BadgeCheck,
  CalendarClock,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";

type Benefit = {
  title: string;
  description: string;
  Icon: LucideIcon;
};

const benefits: Benefit[] = [
  {
    title: "Approved tuition listings",
    description:
      "Browse active tuition posts that have passed MentorLagbe's approval flow before they appear publicly.",
    Icon: BadgeCheck,
  },
  {
    title: "Flexible learning modes",
    description:
      "Choose online sessions from anywhere or offline tuition that fits your area, class level, and routine.",
    Icon: CalendarClock,
  },
  {
    title: "A clearer application flow",
    description:
      "Students can apply with their preferred schedule and learning note, then follow the application status.",
    Icon: HeartHandshake,
  },
  {
    title: "Plans for both sides",
    description:
      "Free accounts help you begin, while Pro unlocks more room for students and tutors through secure Stripe checkout.",
    Icon: ShieldCheck,
  },
];

export function WhyChooseUs() {
  return (
    <section className="page-wrap section-space" aria-label="Why choose MentorLagbe">
      <div className="mentor-soft-panel overflow-hidden px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
        <div className="grid gap-9 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Why MentorLagbe"
              title="Guidance that feels personal, not complicated."
              description="Everything is arranged around the decisions families and tutors actually make: subject, class, mode, schedule, fee, and fit."
            />
            <div className="mt-7 flex flex-wrap gap-2" aria-label="MentorLagbe highlights">
              {["Online & offline", "Student + tutor roles", "Stripe Pro plans"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-primary/15 bg-card/80 px-3.5 py-2 text-xs font-bold text-primary shadow-sm"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map(({ title, description, Icon }) => (
              <article
                key={title}
                className="group rounded-[1.5rem] border border-border/80 bg-card/90 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 motion-reduce:transform-none sm:p-6"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-md shadow-primary/20 transition duration-300 group-hover:rotate-[-4deg] group-hover:scale-105 motion-reduce:transform-none">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-bold tracking-tight text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
