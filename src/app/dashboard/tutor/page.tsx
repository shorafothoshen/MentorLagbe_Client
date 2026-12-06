import { DataTable } from "@/components/dashboard/DataTable"
import { StatsCard } from "@/components/dashboard/StatsCard"

export default function TutorDashboardPage() {
  return <><p className="eyebrow">Tutor overview</p><h1 className="mt-2 text-3xl font-bold">Your teaching dashboard</h1><p className="muted mt-2">Manage your sample listings and discover new learners.</p><div className="mt-7 grid gap-4 sm:grid-cols-3"><StatsCard label="Active tuitions" value="03" note="Across 2 subjects" /><StatsCard label="New applicants" value="12" note="This month" /><StatsCard label="Profile views" value="86" note="Sample statistics" /></div><DataTable title="Your recent tuition posts" rows={[["HSC Mathematics", "Active", "Jun 12"], ["Class 8 Science", "Reviewing", "Jun 09"], ["English conversation", "Filled", "Jun 02"]]} /></>
}
