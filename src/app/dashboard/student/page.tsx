import { DataTable } from "@/components/dashboard/DataTable"
import { StatsCard } from "@/components/dashboard/StatsCard"

export default function StudentDashboardPage() {
  return <><p className="eyebrow">Student overview</p><h1 className="mt-2 text-3xl font-bold">Good morning, Ayesha</h1><p className="muted mt-2">Here is a snapshot of your learning journey.</p><div className="mt-7 grid gap-4 sm:grid-cols-3"><StatsCard label="Applications" value="04" note="2 awaiting response" /><StatsCard label="Saved tuitions" value="08" note="Find your next match" /><StatsCard label="Profile status" value="80%" note="Almost complete" /></div><DataTable title="Recent applications" rows={[["HSC Mathematics", "Applied", "Jun 12"], ["English writing", "Shortlisted", "Jun 10"], ["Class 9 Physics", "Reviewing", "Jun 08"]]} /></>
}
