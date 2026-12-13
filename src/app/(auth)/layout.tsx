import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, GraduationCap } from "lucide-react";

import { ThemeToggle } from "@/components/layout/ThemeToggle";

export default function AuthLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <main className="mentor-public relative isolate flex min-h-svh flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-aurora bg-dot-grid absolute inset-0 -z-10 opacity-70"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -left-24 top-24 -z-10 size-72 rounded-full bg-primary/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 bottom-16 -z-10 size-80 rounded-full bg-accent/20 blur-3xl"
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

      <section className="mx-auto grid w-full max-w-7xl flex-1 place-items-center px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="w-full max-w-[480px]">{children}</div>
      </section>
    </main>
  );
}
