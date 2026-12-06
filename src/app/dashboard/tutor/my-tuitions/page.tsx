import { DataTable } from "@/components/dashboard/DataTable"

export default function MyTuitionsPage() {
  return <><h1 className="text-3xl font-bold">My tuitions</h1><p className="muted mt-2">Manage sample tuition listings.</p><DataTable title="Tuition listings" rows={[["HSC Mathematics", "Active", "12 applicants"], ["Class 8 Science", "Draft", "—"], ["English conversation", "Filled", "4 applicants"]]} /></>
}
