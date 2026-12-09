import type { CSSProperties } from "react";

function Shimmer({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      aria-hidden="true"
      className={`dashboard-shimmer rounded-md ${className}`}
      style={style}
    />
  );
}

function MobileRowSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="space-y-3 rounded-xl border border-border/80 bg-background/70 p-4"
    >
      <Shimmer className="h-4 w-2/3" />
      <div className="flex items-center justify-between gap-4">
        <Shimmer className="h-3 w-1/4" />
        <Shimmer className="h-4 w-1/3" />
      </div>
      <div className="flex items-center justify-between gap-4">
        <Shimmer className="h-3 w-1/4" />
        <Shimmer className="h-4 w-1/4" />
      </div>
    </div>
  );
}

export default function DashboardLoading() {
  return (
    <div
      aria-label="Loading dashboard"
      aria-busy="true"
      className="mx-auto w-full max-w-[90rem] space-y-7"
    >
      <header className="space-y-3">
        <Shimmer className="h-3 w-28" />
        <Shimmer className="h-9 w-64 max-w-full" />
        <Shimmer className="h-4 w-96 max-w-full" />
      </header>

      <section
        aria-label="Loading dashboard statistics"
        className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4"
      >
        {Array.from({ length: 4 }, (_, index) => (
          <article
            key={index}
            className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-4">
                <Shimmer className="h-4 w-28" />
                <Shimmer className="h-8 w-24" />
              </div>
              <Shimmer className="size-11 rounded-2xl" />
            </div>
            <Shimmer className="mt-4 h-3 w-32" />
          </article>
        ))}
      </section>

      <section
        aria-label="Loading dashboard charts"
        className="grid gap-5 xl:grid-cols-[1.4fr_1fr]"
      >
        <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm sm:p-6">
          <Shimmer className="h-5 w-36" />
          <Shimmer className="mt-2 h-4 w-56 max-w-full" />
          <div className="mt-6 flex h-56 items-end gap-3 border-b border-border/70 px-4">
            {[42, 68, 51, 82, 61, 93, 73].map((height, index) => (
              <Shimmer
                key={index}
                className="flex-1 rounded-t-md rounded-b-none"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm sm:p-6">
          <Shimmer className="h-5 w-32" />
          <Shimmer className="mt-2 h-4 w-48 max-w-full" />
          <div className="flex h-56 items-center justify-center">
            <Shimmer className="size-40 rounded-full" />
          </div>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm">
        <header className="border-b border-border/80 px-5 py-4 sm:px-6">
          <Shimmer className="h-5 w-40" />
        </header>
        <div className="hidden md:block">
          <div className="grid grid-cols-5 gap-5 border-b border-border/70 bg-muted/45 px-5 py-3">
            {Array.from({ length: 5 }, (_, index) => (
              <Shimmer key={index} className="h-3 w-20" />
            ))}
          </div>
          <div className="divide-y divide-border/70">
            {Array.from({ length: 4 }, (_, row) => (
              <div key={row} className="grid grid-cols-5 gap-5 px-5 py-4">
                {Array.from({ length: 5 }, (_, column) => (
                  <Shimmer
                    key={column}
                    className={`h-4 ${column === 0 ? "w-3/4" : "w-1/2"}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-3 p-4 md:hidden">
          {Array.from({ length: 3 }, (_, index) => (
            <MobileRowSkeleton key={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
