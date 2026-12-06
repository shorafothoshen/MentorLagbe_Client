import { DataTable } from "@/components/dashboard/DataTable"

export default function AdminTuitionsPage() {
  return <><h1 className="text-3xl font-bold">Tuition moderation</h1><p className="muted mt-2">A design-only queue for sample listings.</p><DataTable title="Review queue" rows={[["HSC Mathematics", "Pending", "Jun 12"], ["Class 7 English", "Approved", "Jun 11"], ["University Admission", "Needs edit", "Jun 10"]]} /></>
}
