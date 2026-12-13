import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";

import { Button } from "@/components/ui/Button";

export function CtaBanner() {
  return (
    <section className="page-wrap section-space">
      <div className="mentor-deep-panel relative isolate overflow-hidden rounded-[2.25rem] border border-primary/25 px-6 py-12 shadow-2xl shadow-primary/20 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <div className="absolute inset-[-120%] animate-[spin_36s_linear_infinite] bg-[conic-gradient(from_0deg,var(--primary),color-mix(in_oklch,var(--chart-2)_70%,var(--foreground)),var(--primary))] opacity-90 motion-reduce:animate-none" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/25 via-transparent to-primary/40" />

          <span className="absolute -left-8 top-8 size-32 animate-[bounce_8s_ease-in-out_infinite] rounded-full border border-primary-foreground/20 bg-primary-foreground/5 motion-reduce:animate-none sm:left-[12%] sm:size-40" />
          <span className="absolute right-[18%] top-10 size-5 animate-[bounce_7s_ease-in-out_infinite] rounded-full bg-primary-foreground/25 motion-reduce:animate-none" />
          <span className="absolute -right-7 bottom-[-2rem] size-36 rotate-12 animate-[bounce_9s_ease-in-out_infinite] rounded-[2rem] border border-primary-foreground/20 bg-primary-foreground/5 motion-reduce:animate-none sm:right-[8%] sm:size-44" />
          <span className="absolute bottom-8 left-[42%] size-3 animate-[bounce_6s_ease-in-out_infinite] rounded-full bg-primary-foreground/30 motion-reduce:animate-none" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <span className="mx-auto mb-5 grid size-12 place-items-center rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground shadow-sm backdrop-blur">
            <GraduationCap className="size-6" aria-hidden="true" />
          </span>
          <h2 className="font-heading text-3xl leading-tight font-extrabold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
            Your next big step starts with the right mentor.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-primary-foreground/80 sm:text-base sm:leading-7">
            Find a tutor who fits your goals, or share your expertise with
            learners ready to grow.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              render={<Link href="/tuitions" />}
              nativeButton={false}
              className="shine h-12 rounded-full bg-primary-foreground px-6 font-semibold text-primary shadow-md transition-transform hover:-translate-y-0.5 hover:bg-primary-foreground/90 motion-reduce:transform-none"
            >
              Browse Tuitions
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button
              render={<Link href="/sign-up?role=tutor" />}
              nativeButton={false}
              variant="outline"
              className="h-12 rounded-full border-primary-foreground/35 bg-primary-foreground/10 px-6 font-semibold text-primary-foreground backdrop-blur transition-colors hover:border-primary-foreground/50 hover:bg-primary-foreground/20 hover:text-primary-foreground"
            >
              Join as Tutor
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
