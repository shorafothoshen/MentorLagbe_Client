"use client";

import { useEffect, useState } from "react";

import {
  DataTable,
  type DataTableColumn,
} from "@/components/dashboard/DataTable";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { getAdminPayments } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";
import type { AdminTransaction } from "@/types/dashboard";

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState<AdminTransaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void getAdminPayments()
      .then(({ items }) => {
        if (active) setTransactions(items);
      })
      .catch((error: unknown) => {
        if (active) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Could not load transactions.",
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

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
      cell: (transaction) => formatCurrency(transaction.amount),
    },
    { key: "transactionId", header: "Transaction ID" },
    { key: "date", header: "Date" },
  ];

  return (
    <>
      <h1 className="text-3xl font-bold">Transactions</h1>
      <p className="muted mt-2">Review plan purchases and transaction records.</p>
      {loadError && (
        <p role="alert" className="mt-5 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">
          {loadError}
        </p>
      )}
      <DataTable
        title="Recent transactions"
        columns={columns}
        rows={transactions}
        getRowKey={(transaction) => transaction.id}
        isLoading={isLoading}
        emptyTitle="No transactions found"
        emptyDescription="Completed plan purchases will appear here."
      />
    </>
  );
}
