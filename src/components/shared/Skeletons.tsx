export function Skeletons() {
  return <main className="page-wrap space-y-4 py-10" aria-label="Loading preview"><div className="h-8 w-1/3 animate-pulse rounded bg-slate-200" /><div className="h-4 w-2/3 animate-pulse rounded bg-slate-200" /><div className="grid gap-4 pt-5 md:grid-cols-3">{[1, 2, 3].map((item) => <div key={item} className="h-40 animate-pulse rounded-2xl bg-slate-200" />)}</div></main>
}
