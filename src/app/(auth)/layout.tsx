import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ThemeToggle } from "@/components/layout/ThemeToggle";

export default function AuthLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <main className="min-h-screen bg-background">
      <div className="flex justify-end gap-2 px-4 pt-4 sm:px-6 sm:pt-6">
        <ThemeToggle />
        <Link
          href="/"
          className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-background px-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Back to home
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      <section className="flex justify-center px-4 py-8 sm:px-6">
        <div className="w-full max-w-md">{children}</div>
      </section>
    </main>
  );
}
