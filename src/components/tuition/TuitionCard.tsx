import Link from "next/link"
import { StatusBadge } from "@/components/shared/StatusBadge"

export type TuitionCardData = { title: string; tutor: string; subject: string; location: string; rate: string; initials: string }

export function TuitionCard({ tuition }: { tuition: TuitionCardData }) {
  return <article className="surface-card p-5 transition hover:-translate-y-0.5"><div className="flex items-start justify-between gap-4"><div><StatusBadge label={tuition.subject} /><h2 className="mt-3 text-lg font-bold">{tuition.title}</h2><p className="muted mt-1 text-sm">{tuition.location}</p></div><span className="grid size-11 shrink-0 place-items-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-900">{tuition.initials}</span></div><div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-[var(--line)] pt-4"><div><p className="text-sm font-semibold">{tuition.tutor}</p><p className="muted mt-1 text-sm">{tuition.rate}</p></div><Link href="/tuitions/demo" className="button-secondary text-sm">View details</Link></div></article>
}
