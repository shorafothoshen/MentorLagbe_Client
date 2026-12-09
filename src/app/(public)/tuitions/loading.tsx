function ShimmerBlock({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`tuition-skeleton-shimmer rounded-md ${className}`}
    />
  );
}

export default function Loading() {
  return (
    <>
      <style>{`
        @keyframes tuition-skeleton-shimmer {
          to {
            transform: translateX(100%);
          }
        }

        .tuition-skeleton-shimmer {
          position: relative;
          display: block;
          overflow: hidden;
          background: var(--muted);
        }

        .tuition-skeleton-shimmer::after {
          position: absolute;
          inset: 0;
          content: "";
          transform: translateX(-100%);
          background: linear-gradient(
            90deg,
            transparent,
            color-mix(in oklch, var(--background) 72%, transparent),
            transparent
          );
          animation: tuition-skeleton-shimmer 1.6s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .tuition-skeleton-shimmer::after {
            animation: none;
          }
        }
      `}</style>
      <header className="relative overflow-hidden border-b border-border/70 bg-aurora bg-dot-grid">
        <div className="page-wrap space-y-4 py-12 md:py-16">
          <ShimmerBlock className="h-6 w-40 rounded-full" />
          <ShimmerBlock className="h-11 w-full max-w-2xl" />
          <ShimmerBlock className="h-6 w-full max-w-xl" />
        </div>
      </header>

      <section
        className="page-wrap py-7 pb-16 sm:py-9"
        aria-label="Loading tuition listings"
        aria-busy="true"
      >
        <div className="glass hidden rounded-2xl p-4 lg:block">
          <div className="grid gap-3 xl:grid-cols-[minmax(220px,1.4fr)_repeat(3,minmax(145px,1fr))_auto]">
            <ShimmerBlock className="h-11 rounded-xl" />
            <ShimmerBlock className="h-11 rounded-xl" />
            <ShimmerBlock className="h-11 rounded-xl" />
            <ShimmerBlock className="h-11 rounded-xl" />
            <ShimmerBlock className="h-11 w-24 rounded-xl" />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 auto-rows-fr gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 9 }, (_, index) => (
            <div
              key={index}
              className="h-full overflow-hidden rounded-2xl border border-border bg-card"
            >
              <ShimmerBlock className="aspect-video w-full rounded-none" />
              <div className="space-y-4 p-5">
                <div className="flex items-center justify-between gap-3">
                  <ShimmerBlock className="h-6 w-24 rounded-full" />
                  <ShimmerBlock className="h-4 w-28" />
                </div>
                <ShimmerBlock className="h-12 w-full" />
                <div className="flex items-center gap-3">
                  <ShimmerBlock className="size-9 rounded-full" />
                  <div className="space-y-2">
                    <ShimmerBlock className="h-4 w-28" />
                    <ShimmerBlock className="h-3 w-12" />
                  </div>
                </div>
                <ShimmerBlock className="h-11 w-full rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
