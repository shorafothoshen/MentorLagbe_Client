import { DataTable } from "@/components/dashboard/DataTable"

export default function AdminUsersPage() {
  return <><h1 className="text-3xl font-bold">Users</h1><p className="muted mt-2">Static table design for platform members.</p><DataTable title="Member directory" rows={[["Ayesha Rahman", "Student", "Active"], ["Nusrat Jahan", "Tutor", "Active"], ["Rafi Ahmed", "Tutor", "Pending"]]} /></>
}
