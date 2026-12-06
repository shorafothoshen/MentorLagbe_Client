export function EmptyState({ title, description }: { title: string; description: string }) {
  return <section className="surface-card px-6 py-12 text-center"><span className="mx-auto grid size-12 place-items-center rounded-full bg-emerald-50 text-xl text-emerald-800">✦</span><h2 className="mt-4 text-lg font-bold">{title}</h2><p className="muted mx-auto mt-2 max-w-md text-sm leading-6">{description}</p></section>
}
