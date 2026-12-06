import { DataTable } from "@/components/dashboard/DataTable"
import { StatsCard } from "@/components/dashboard/StatsCard"

export default function AdminDashboardPage() {
  return <><p className="eyebrow">Platform overview</p><h1 className="mt-2 text-3xl font-bold">Admin dashboard</h1><p className="muted mt-2">Sample moderation and platform statistics.</p><div className="mt-7 grid gap-4 sm:grid-cols-3"><StatsCard label="Members" value="1,284" note="Sample total" /><StatsCard label="Tuition posts" value="326" note="Sample total" /><StatsCard label="Pending review" value="18" note="Needs attention" /></div><DataTable title="Recent activity" rows={[["New tutor profile", "Needs review", "Today"], ["Tuition listing", "Approved", "Yesterday"], ["Payment record", "Completed", "Yesterday"]]} /></>
}
