function Shimmer({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`dashboard-shimmer rounded-md ${className}`}
    />
  );
}

export default function Loading() {
  return (
    <main aria-label="Loading page" aria-busy="true" className="min-h-screen">
      <section className="relative overflow-hidden border-b border-border/70 bg-aurora bg-dot-grid">
        <div className="page-wrap space-y-5 py-16 sm:py-20">
          <Shimmer className="h-6 w-36 rounded-full" />
          <Shimmer className="h-12 w-full max-w-2xl sm:h-16" />
          <Shimmer className="h-5 w-full max-w-xl" />
          <div className="flex flex-wrap gap-3 pt-2">
            <Shimmer className="h-11 w-36 rounded-full" />
            <Shimmer className="h-11 w-32 rounded-full" />
          </div>
        </div>
      </section>

      <section className="page-wrap py-10 sm:py-14">
        <div className="mb-6 space-y-3">
          <Shimmer className="h-8 w-64 max-w-full" />
          <Shimmer className="h-4 w-96 max-w-full" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <article
              key={index}
              className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm"
            >
              <Shimmer className="aspect-video rounded-none" />
              <div className="space-y-4 p-5">
                <div className="flex items-center justify-between gap-3">
                  <Shimmer className="h-6 w-24 rounded-full" />
                  <Shimmer className="h-4 w-20" />
                </div>
                <Shimmer className="h-6 w-4/5" />
                <Shimmer className="h-4 w-full" />
                <Shimmer className="h-4 w-2/3" />
                <div className="flex items-center gap-3 pt-1">
                  <Shimmer className="size-10 rounded-full" />
                  <div className="space-y-2">
                    <Shimmer className="h-4 w-28" />
                    <Shimmer className="h-3 w-16" />
                  </div>
                </div>
                <Shimmer className="h-10 w-full rounded-full" />
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
