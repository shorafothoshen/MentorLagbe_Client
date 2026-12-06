import Link from "next/link"

export default function DashboardPage() {
  return <section className="surface-card p-8"><p className="eyebrow">Your learning space</p><h1 className="mt-3 text-3xl font-bold">Welcome to your dashboard</h1><p className="muted mt-2">Choose a demo view to explore the layout.</p><div className="mt-7 flex flex-wrap gap-3"><Link className="button-primary" href="/dashboard/student">Student view</Link><Link className="button-secondary" href="/dashboard/tutor">Tutor view</Link><Link className="button-secondary" href="/dashboard/admin">Admin view</Link></div></section>
}
