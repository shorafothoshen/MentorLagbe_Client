import { DataTable } from "@/components/dashboard/DataTable"

export default function ApplicantsPage() {
  return <><h1 className="text-3xl font-bold">Applicants</h1><p className="muted mt-2">Review sample applicants for your tuition posts.</p><DataTable title="Recent applicants" rows={[["Maliha Rahman", "HSC Mathematics", "New"], ["Tahmid Hasan", "Class 8 Science", "Shortlisted"], ["Nabila Islam", "English conversation", "New"]]} /></>
}
