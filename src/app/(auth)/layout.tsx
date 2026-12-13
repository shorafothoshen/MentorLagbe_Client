import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, GraduationCap, Star } from "lucide-react";

import { ThemeToggle } from "@/components/layout/ThemeToggle";

export default function AuthLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <main className="mentor-public relative isolate min-h-screen overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-aurora bg-dot-grid absolute inset-0 -z-10 opacity-70"
      />
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8">
        <Link
          href="/"
          aria-label="MentorLagbe home"
          className="group inline-flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="grid size-10 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-md shadow-primary/25 transition group-hover:rotate-[-4deg] group-hover:scale-105 motion-reduce:transform-none">
            <GraduationCap className="size-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-foreground">
            Mentor<span className="text-primary">Lagbe</span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-primary/15 bg-card/85 px-4 text-sm font-bold text-primary shadow-sm backdrop-blur transition hover:border-primary/35 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Back to home
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <section className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-8 lg:py-16">
        <div className="relative mx-auto hidden w-full max-w-[560px] lg:block">
          <div
            aria-hidden="true"
            className="absolute -inset-8 rounded-[45%] bg-accent/35 blur-3xl"
          />
          <div className="relative aspect-[4/5] max-h-[640px] overflow-hidden rounded-[2.25rem] border-4 border-card bg-card shadow-2xl shadow-primary/20 ring-1 ring-primary/15">
            <Image
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85"
              alt="Students learning together"
              fill
              priority
              unoptimized
              sizes="(max-width: 1024px) 0vw, 44vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-emerald-950/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3.5 py-1.5 text-xs font-bold backdrop-blur-md">
                <BadgeCheck className="size-3.5" aria-hidden="true" />
                Learn with confidence
              </span>
              <p className="mt-4 max-w-md font-heading text-3xl font-extrabold leading-tight">
                The right mentor makes the next step clearer.
              </p>
            </div>
          </div>

          <div className="glass absolute -right-5 top-14 flex items-center gap-3 rounded-[1.35rem] p-4 shadow-xl shadow-primary/15">
            <span className="grid size-11 place-items-center rounded-2xl bg-accent text-accent-foreground">
              <Star className="size-5 fill-current" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-lg font-extrabold leading-tight text-foreground">
                4.9 / 5
              </span>
              <span className="text-xs text-muted-foreground">
                Learner rating
              </span>
            </span>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-[480px]">{children}</div>
      </section>
    </main>
  );
}
