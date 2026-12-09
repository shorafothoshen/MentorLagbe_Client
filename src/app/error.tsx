"use client";

import Link from "next/link";
import { CircleAlert } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/Button";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="relative isolate flex min-h-[80vh] items-center justify-center overflow-hidden bg-aurora bg-dot-grid px-4 py-16">
      <section
        role="alert"
        className="w-full max-w-xl rounded-3xl border border-border/80 bg-card/85 p-7 text-center shadow-xl shadow-foreground/5 backdrop-blur-xl sm:p-10"
      >
        <div className="mx-auto grid size-24 place-items-center rounded-full border border-destructive/15 bg-destructive/10 text-destructive">
          <CircleAlert
            className="animate-float size-12 motion-reduce:animate-none"
            aria-hidden="true"
          />
        </div>
        <p className="eyebrow mt-6">Unexpected error</p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          We hit a small snag.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
          This page couldn&apos;t load right now. You can try again or return to
          the home page.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            type="button"
            onClick={reset}
            className="h-11 rounded-full px-6 font-semibold"
          >
            Try again
          </Button>
          <Link
            href="/"
            className={buttonVariants({
              variant: "outline",
              size: "lg",
              className: "h-11 rounded-full px-6",
            })}
          >
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
