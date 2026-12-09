import {
  DataTable,
  type DataTableColumn,
} from "@/components/dashboard/DataTable";
import { StatusBadge } from "@/components/shared/StatusBadge";
import {
  MOCK_ADMIN_TRANSACTIONS,
  type AdminTransaction,
} from "@/lib/mock-admin-data";

export default function AdminTransactionsPage() {
  const columns: DataTableColumn<AdminTransaction>[] = [
    { key: "userName", header: "User Name" },
    { key: "email", header: "Email" },
    { key: "role", header: "Role" },
    {
      key: "plan",
      header: "Plan",
      cell: (transaction) => <StatusBadge label={transaction.plan} />,
    },
    {
      key: "amount",
      header: "Amount",
      cell: (transaction) =>
        `৳${new Intl.NumberFormat("en-BD").format(transaction.amount)}`,
    },
    { key: "transactionId", header: "Transaction ID" },
    { key: "date", header: "Date" },
  ];

  return (
    <>
      <h1 className="text-3xl font-bold">Transactions</h1>
      <p className="muted mt-2">Review plan purchases and transaction records.</p>
      <DataTable
        title="Recent transactions"
        columns={columns}
        rows={MOCK_ADMIN_TRANSACTIONS}
        getRowKey={(transaction) => transaction.id}
        emptyTitle="No transactions found"
        emptyDescription="Completed plan purchases will appear here."
      />
    </>
  );
}
