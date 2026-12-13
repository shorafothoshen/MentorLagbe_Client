import { Shimmer } from "@/components/shared/Shimmer";

export default function Loading() {
  return (
    <>
      <header className="relative overflow-hidden border-b border-border/70 bg-aurora bg-dot-grid">
        <div className="page-wrap space-y-4 py-12 md:py-16">
          <Shimmer className="h-6 w-40 rounded-full" />
          <Shimmer className="h-11 w-full max-w-2xl" />
          <Shimmer className="h-6 w-full max-w-xl" />
        </div>
      </header>

      <section
        className="page-wrap py-7 pb-16 sm:py-9"
        aria-label="Loading tuition listings"
        aria-busy="true"
      >
        <div className="glass hidden rounded-[1.75rem] border-primary/10 p-4 shadow-xl shadow-primary/10 lg:block">
          <div className="grid gap-3 xl:grid-cols-[minmax(220px,1.4fr)_repeat(3,minmax(145px,1fr))_auto]">
            <Shimmer className="h-11 rounded-xl" />
            <Shimmer className="h-11 rounded-xl" />
            <Shimmer className="h-11 rounded-xl" />
            <Shimmer className="h-11 rounded-xl" />
            <Shimmer className="h-11 w-24 rounded-xl" />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 auto-rows-fr gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 9 }, (_, index) => (
            <div
              key={index}
              className="h-full overflow-hidden mentor-card"
            >
              <Shimmer className="aspect-video w-full rounded-none" />
              <div className="space-y-4 p-5">
                <div className="flex items-center justify-between gap-3">
                  <Shimmer className="h-6 w-24 rounded-full" />
                  <Shimmer className="h-4 w-28" />
                </div>
                <Shimmer className="h-12 w-full" />
                <div className="flex items-center gap-3">
                  <Shimmer className="size-9 rounded-full" />
                  <div className="space-y-2">
                    <Shimmer className="h-4 w-28" />
                    <Shimmer className="h-3 w-12" />
                  </div>
                </div>
                <Shimmer className="h-11 w-full rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
