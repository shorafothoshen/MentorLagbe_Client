import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div
      className="page-wrap pb-32 pt-7 sm:pb-36 sm:pt-9 lg:pb-16"
      aria-label="Loading tuition details"
      aria-busy="true"
    >
      <Skeleton className="h-5 w-28 rounded-full" />
      <div className="mt-5 grid items-start gap-7 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)] xl:gap-9">
        <div className="min-w-0 space-y-7">
          <div className="overflow-hidden rounded-3xl border border-border bg-card">
            <Skeleton className="aspect-video w-full rounded-none" />
            <div className="space-y-4 p-5 sm:p-7 lg:p-8">
              <div className="flex flex-wrap gap-2">
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-6 w-24 rounded-full" />
                <Skeleton className="h-6 w-28 rounded-full" />
              </div>
              <Skeleton className="h-10 w-full max-w-3xl" />
              <Skeleton className="h-5 w-full max-w-xl" />
            </div>
          </div>

          <section className="space-y-4">
            <Skeleton className="h-7 w-44" />
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 5 }, (_, index) => (
                <div
                  key={index}
                  className="glass flex items-center gap-3 rounded-2xl p-4"
                >
                  <Skeleton className="size-10 shrink-0 rounded-xl" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-3 w-16" />
                    <Skeleton className="h-4 w-28 max-w-full" />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4 rounded-3xl border border-border bg-card p-5 sm:p-7">
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </section>

          <section className="glass space-y-4 rounded-3xl p-5 sm:p-7">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-7 w-44" />
            <div className="flex items-center gap-4">
              <Skeleton className="size-16 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-40" />
              </div>
            </div>
          </section>
        </div>

        <aside className="hidden lg:block">
          <div className="glass sticky top-24 space-y-5 rounded-3xl border border-border/80 p-6">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-40" />
            <Skeleton className="h-px w-full" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-11 w-full rounded-full" />
          </div>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-background/90 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="space-y-2">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-6 w-24" />
          </div>
          <Skeleton className="h-11 w-[min(55%,220px)] rounded-full" />
        </div>
      </div>
    </div>
  );
}
