"use client";

import { useEffect } from "react";
import Link from "next/link";
import { CircleAlert } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/Button";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
  retry: () => void;
};

export default function ErrorPage({ error, reset, retry }: ErrorPageProps) {
  useEffect(() => {
    // Surface the real failure (with its digest, to match server logs)
    // instead of silently swallowing it.
    console.error("[app error]", error?.digest ?? "", error);
  }, [error]);

  // `retry` re-fetches and re-renders the segment, which is what recovers
  // from Server Component errors; `reset` only clears local error state.
  const handleRetry = retry ?? reset;
  return (
    <main className="mentor-public relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-aurora bg-dot-grid px-4 py-16">
      <section
        role="alert"
        className="mentor-card w-full max-w-xl p-7 text-center backdrop-blur-xl sm:p-10"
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
            onClick={handleRetry}
            className="h-12 rounded-full bg-primary px-7 font-bold text-primary-foreground shadow-md shadow-primary/25 hover:bg-primary/90"
          >
            Try again
          </Button>
          <Link
            href="/"
            className={buttonVariants({
              variant: "outline",
              size: "lg",
              className: "h-12 rounded-full border-primary/25 bg-card px-7 font-bold text-primary shadow-sm hover:bg-primary/5",
            })}
          >
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
