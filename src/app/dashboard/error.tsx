"use client";

import { useEffect } from "react";
import Link from "next/link";
import { CircleAlert } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/Button";

type DashboardErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
  retry: () => void;
};

// Catches errors from nested dashboard segments (role layouts/pages) while
// keeping the dashboard shell mounted. Errors thrown by
// `app/dashboard/layout.tsx` itself still bubble to the root error boundary.
export default function DashboardError({
  error,
  reset,
  retry,
}: DashboardErrorProps) {
  useEffect(() => {
    console.error("[dashboard error]", error?.digest ?? "", error);
  }, [error]);

  const handleRetry = retry ?? reset;

  return (
    <section
      role="alert"
      className="mentor-card mx-auto max-w-xl p-7 text-center sm:p-10"
    >
      <div className="mx-auto grid size-20 place-items-center rounded-full border border-destructive/15 bg-destructive/10 text-destructive">
        <CircleAlert className="size-10" aria-hidden="true" />
      </div>
      <p className="eyebrow mt-6">Unexpected error</p>
      <h1 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
        This dashboard section couldn&apos;t load.
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
        The connection may have dropped briefly. Try again, or return to the
        home page.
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
            className:
              "h-12 rounded-full border-primary/25 bg-card px-7 font-bold text-primary shadow-sm hover:bg-primary/5",
          })}
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
