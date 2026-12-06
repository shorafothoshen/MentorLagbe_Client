import { DataTable } from "@/components/dashboard/DataTable"

export default function AdminTransactionsPage() {
  return <><h1 className="text-3xl font-bold">Transactions</h1><p className="muted mt-2">Example transaction records for the admin view.</p><DataTable title="Recent transactions" rows={[["TXN-2048", "৳1,200", "Completed"], ["TXN-2047", "৳800", "Pending"], ["TXN-2046", "৳1,200", "Completed"]]} /></>
}
