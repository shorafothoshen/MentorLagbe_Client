"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import {
  DataTable,
  type DataTableColumn,
} from "@/components/dashboard/DataTable";
import {
  TuitionStatusFilter,
  type TuitionStatusFilterValue,
} from "@/components/dashboard/TuitionStatusFilter";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/Button";
import {
  getAdminTuitions,
  updateAdminTuitionApproval,
} from "@/lib/api";
import { formatCurrency } from "@/lib/utils";
import type {
  AdminTuition,
  AdminTuitionStatus,
} from "@/types/dashboard";

const approvalValues: Record<
  Exclude<AdminTuitionStatus, "Pending">,
  "approved" | "rejected"
> = {
  Approved: "approved",
  Rejected: "rejected",
};

export default function AdminTuitionsPage() {
  const [tuitions, setTuitions] = useState<AdminTuition[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [filter, setFilter] = useState<TuitionStatusFilterValue>("All");

  useEffect(() => {
    let active = true;
    void getAdminTuitions()
      .then(({ items }) => {
        if (active) setTuitions(items);
      })
      .catch((error: unknown) => {
        if (active) {
          setLoadError(
            error instanceof Error ? error.message : "Could not load tuitions.",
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

  const filteredTuitions =
    filter === "All"
      ? tuitions
      : tuitions.filter((tuition) => tuition.status === filter);

  const updateStatus = async (tuition: AdminTuition, status: AdminTuitionStatus) => {
    try {
      const updated = await updateAdminTuitionApproval(
        tuition.id,
        approvalValues[status as Exclude<AdminTuitionStatus, "Pending">],
      );
      setTuitions((current) =>
        current.map((item) =>
          item.id === tuition.id ? updated : item,
        ),
      );
      toast.success(`Tuition ${status.toLowerCase()}`, {
        description: tuition.title,
      });
    } catch (error) {
      toast.error("Could not update tuition approval", {
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    }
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
      cell: (tuition) => formatCurrency(tuition.monthlyFee),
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
      {loadError && (
        <p role="alert" className="mt-5 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">
          {loadError}
        </p>
      )}
      <TuitionStatusFilter
        active={filter}
        counts={{
          All: tuitions.length,
          Pending: tuitions.filter((tuition) => tuition.status === "Pending")
            .length,
          Approved: tuitions.filter((tuition) => tuition.status === "Approved")
            .length,
          Rejected: tuitions.filter((tuition) => tuition.status === "Rejected")
            .length,
        }}
        onChange={setFilter}
      />
      <DataTable
        title={`${filteredTuitions.length} ${filter === "All" ? "" : filter.toLowerCase() + " "}listings`}
        columns={columns}
        rows={filteredTuitions}
        getRowKey={(tuition) => tuition.id}
        isLoading={isLoading}
        emptyTitle="No listings in this queue"
        emptyDescription="Choose another status filter to see more listings."
      />
    </>
  );
}

