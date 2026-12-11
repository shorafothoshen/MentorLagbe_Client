"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import { CancelApplicationDialog } from "@/components/dashboard/CancelApplicationDialog";
import {
  DataTable,
  type DataTableColumn,
} from "@/components/dashboard/DataTable";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/Button";
import { deleteApplication, getStudentApplications } from "@/lib/api";
import { formatStatus } from "@/lib/utils";
import type { StudentApplication } from "@/types/dashboard";

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState<StudentApplication[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [cancelApplicationId, setCancelApplicationId] = useState<string | null>(
    null,
  );
  const applicationToCancel = applications.find(
    (application) => application.id === cancelApplicationId,
  );

  useEffect(() => {
    let active = true;
    void getStudentApplications()
      .then((records) => {
        if (active) {
          setApplications(records);
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Could not load your applications.",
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

  const columns: DataTableColumn<StudentApplication>[] = [
    { key: "title", header: "Tuition Title" },
    {
      key: "tutorName",
      header: "Tutor Name & Email",
      cell: (application) => (
        <div>
          <p className="font-semibold text-foreground">
            {application.tutorName}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {application.tutorEmail}
          </p>
        </div>
      ),
    },
    {
      key: "monthlyFee",
      header: "Monthly Fee",
      cell: (application) =>
        `৳ ${new Intl.NumberFormat("en-BD").format(application.monthlyFee)}`,
    },
    { key: "appliedDate", header: "Applied Date" },
    {
      key: "status",
      header: "Status",
      cell: (application) => (
        <StatusBadge label={formatStatus(application.status)} />
      ),
    },
    {
      key: "id",
      header: "Action",
      cell: (application) =>
        application.status === "pending" ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 rounded-full border-destructive/25 px-3 text-destructive hover:bg-destructive/10 hover:text-destructive"
            onClick={() => setCancelApplicationId(application.id)}
          >
            Cancel
          </Button>
        ) : (
          <span className="text-sm text-muted-foreground">—</span>
        ),
    },
  ];

  const confirmCancellation = async () => {
    if (!applicationToCancel) {
      return;
    }

    if (applicationToCancel.status !== "pending") {
      toast.error("This application can no longer be cancelled.");
      setCancelApplicationId(null);
      return;
    }

    try {
      await deleteApplication(applicationToCancel.id);
      setApplications((currentApplications) =>
        currentApplications.filter(
          (application) => application.id !== applicationToCancel.id,
        ),
      );
      setCancelApplicationId(null);
      toast.success("Application cancelled");
    } catch (error) {
      toast.error("Could not cancel this application", {
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    }
  };

  return (
    <>
      <h1 className="text-3xl font-bold">My applications</h1>
      <p className="muted mt-2">
        Review application details and check each tutor’s response.
      </p>
      {loadError && (
        <p role="alert" className="mt-5 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">
          {loadError}
        </p>
      )}
      <DataTable
        title="Application history"
        columns={columns}
        rows={applications}
        getRowKey={(application) => application.id}
        emptyTitle={isLoading ? "Loading applications…" : "No applications yet"}
        emptyDescription={isLoading ? "Your application history is loading." : "Apply to a tuition to keep track of it here."}
      />

      <CancelApplicationDialog
        open={cancelApplicationId !== null}
        applicationTitle={applicationToCancel?.title}
        onOpenChange={(open) => {
          if (!open) setCancelApplicationId(null);
        }}
        onConfirm={confirmCancellation}
      />
    </>
  );
}
