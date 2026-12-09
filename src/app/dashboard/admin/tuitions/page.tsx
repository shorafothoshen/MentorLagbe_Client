"use client";

import { useState } from "react";
import { toast } from "sonner";

import {
  DataTable,
  type DataTableColumn,
} from "@/components/dashboard/DataTable";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/Button";
import {
  MOCK_ADMIN_TUITIONS,
  type AdminTuition,
  type AdminTuitionStatus,
} from "@/lib/mock-admin-data";

type TuitionFilter = "All" | AdminTuitionStatus;

const filters: TuitionFilter[] = ["All", "Pending", "Approved", "Rejected"];

export default function AdminTuitionsPage() {
  const [tuitions, setTuitions] = useState(MOCK_ADMIN_TUITIONS);
  const [filter, setFilter] = useState<TuitionFilter>("All");

  const filteredTuitions =
    filter === "All"
      ? tuitions
      : tuitions.filter((tuition) => tuition.status === filter);

  const updateStatus = (tuition: AdminTuition, status: AdminTuitionStatus) => {
    setTuitions((current) =>
      current.map((item) =>
        item.id === tuition.id ? { ...item, status } : item,
      ),
    );
    toast.success(`Tuition ${status.toLowerCase()}`, {
      description: tuition.title,
    });
  };

  const columns: DataTableColumn<AdminTuition>[] = [
    {
      key: "title",
      header: "Tuition",
      cell: (tuition) => (
        <span className="block max-w-64 whitespace-normal font-semibold">
          {tuition.title}
        </span>
      ),
    },
    { key: "tutor", header: "Tutor" },
    { key: "subject", header: "Subject" },
    {
      key: "monthlyFee",
      header: "Monthly Fee",
      cell: (tuition) => `৳${new Intl.NumberFormat("en-BD").format(tuition.monthlyFee)}`,
    },
    {
      key: "status",
      header: "Status",
      cell: (tuition) => <StatusBadge label={tuition.status} />,
    },
    { key: "updated", header: "Updated" },
    {
      key: "id",
      header: "Review",
      className: "text-right",
      cell: (tuition) =>
        tuition.status === "Pending" ? (
          <div className="flex flex-wrap justify-end gap-2">
            <Button
              type="button"
              size="sm"
              className="h-8 rounded-full px-3"
              onClick={() => updateStatus(tuition, "Approved")}
            >
              Approve
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="h-8 rounded-full border-destructive/25 px-3 text-destructive hover:bg-destructive/10 hover:text-destructive"
              onClick={() => updateStatus(tuition, "Rejected")}
            >
              Reject
            </Button>
          </div>
        ) : (
          <span className="text-xs text-muted-foreground">Reviewed</span>
        ),
    },
  ];

  return (
    <>
      <h1 className="text-3xl font-bold">Tuition moderation</h1>
      <p className="muted mt-2">Review and manage tuition listings submitted by tutors.</p>
      <div
        className="mt-6 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter tuitions by status"
      >
        {filters.map((status) => {
          const count =
            status === "All"
              ? tuitions.length
              : tuitions.filter((tuition) => tuition.status === status).length;

          return (
            <Button
              key={status}
              type="button"
              variant={filter === status ? "default" : "outline"}
              aria-pressed={filter === status}
              onClick={() => setFilter(status)}
              className="h-9 rounded-full px-4"
            >
              {status} <span className="ml-1 opacity-75">{count}</span>
            </Button>
          );
        })}
      </div>
      <DataTable
        title={`${filteredTuitions.length} ${filter === "All" ? "" : filter.toLowerCase() + " "}listings`}
        columns={columns}
        rows={filteredTuitions}
        getRowKey={(tuition) => tuition.id}
        emptyTitle="No listings in this queue"
        emptyDescription="Choose another status filter to see more listings."
      />
    </>
  );
}
