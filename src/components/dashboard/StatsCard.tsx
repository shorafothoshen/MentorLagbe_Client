export function StatsCard({ label, value, note }: { label: string; value: string; note: string }) {
  return <article className="surface-card p-5"><p className="muted text-sm">{label}</p><p className="mt-2 text-3xl font-black">{value}</p><p className="muted mt-2 text-xs">{note}</p></article>
}
