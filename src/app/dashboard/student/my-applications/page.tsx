import { DataTable } from "@/components/dashboard/DataTable"

export default function MyApplicationsPage() {
  return <><h1 className="text-3xl font-bold">My applications</h1><p className="muted mt-2">Track the sample tuition applications below.</p><DataTable title="Application history" rows={[["HSC Mathematics", "Applied", "Jun 12"], ["English writing", "Shortlisted", "Jun 10"], ["Class 9 Physics", "Reviewing", "Jun 08"]]} /></>
}
