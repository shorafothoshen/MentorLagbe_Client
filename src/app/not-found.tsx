import Link from "next/link";

import { buttonVariants } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="mentor-public relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-aurora bg-dot-grid px-4 py-16">
      <section className="mentor-card w-full max-w-2xl p-7 text-center backdrop-blur-xl sm:p-10">
        <div
          aria-hidden="true"
          className="font-heading text-[clamp(8rem,30vw,15rem)] leading-[0.85] font-extrabold tracking-[-0.08em] text-primary/15"
        >
          <span className="animate-float inline-block">4</span>
          <span className="animate-float inline-block [animation-delay:-0.6s]">
            0
          </span>
          <span className="animate-float inline-block [animation-delay:-1.2s]">
            4
          </span>
        </div>
        <p className="eyebrow mt-6">Page not found</p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          This page took a wrong turn.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
          The link may be outdated, or the page may have moved. Let&apos;s get
          you back to MentorLagbe.
        </p>
        <Link
          href="/"
          className={buttonVariants({
            size: "lg",
            className: "mt-7 h-12 rounded-full bg-primary px-7 font-bold text-primary-foreground shadow-md shadow-primary/25 hover:bg-primary/90",
          })}
        >
          Back to Home
        </Link>
      </section>
    </main>
  );
}
