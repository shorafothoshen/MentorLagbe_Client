"use client";

import { useState } from "react";
import { AlertDialog } from "@base-ui/react/alert-dialog";
import { toast } from "sonner";

import {
  DataTable,
  type DataTableColumn,
} from "@/components/dashboard/DataTable";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/Button";
import {
  MOCK_STUDENT_APPLICATIONS,
  type StudentApplication,
} from "@/lib/mock-student-data";

function formatStatus(status: StudentApplication["status"]) {
  return status[0].toUpperCase() + status.slice(1);
}

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState(
    MOCK_STUDENT_APPLICATIONS,
  );
  const [cancelApplicationId, setCancelApplicationId] = useState<string | null>(
    null,
  );
  const applicationToCancel = applications.find(
    (application) => application.id === cancelApplicationId,
  );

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

  const confirmCancellation = () => {
    if (!applicationToCancel) {
      return;
    }

    if (applicationToCancel.status !== "pending") {
      toast.error("This application can no longer be cancelled.");
      setCancelApplicationId(null);
      return;
    }

    setApplications((currentApplications) =>
      currentApplications.map((application) =>
        application.id === applicationToCancel.id
          ? { ...application, status: "cancelled" }
          : application,
      ),
    );
    setCancelApplicationId(null);
    toast.success("Application cancelled", {
      description: `Your application for “${applicationToCancel.title}” was cancelled.`,
    });
  };

  return (
    <>
      <h1 className="text-3xl font-bold">My applications</h1>
      <p className="muted mt-2">
        Review application details and check each tutor’s response.
      </p>
      <DataTable
        title="Application history"
        columns={columns}
        rows={applications}
        getRowKey={(application) => application.id}
        emptyTitle="No applications yet"
        emptyDescription="Apply to a tuition to keep track of it here."
      />

      <AlertDialog.Root
        open={cancelApplicationId !== null}
        onOpenChange={(open) => {
          if (!open) setCancelApplicationId(null);
        }}
      >
        <AlertDialog.Portal>
          <AlertDialog.Backdrop className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
          <AlertDialog.Popup className="fixed top-1/2 left-1/2 z-[51] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-2xl outline-none transition duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            <AlertDialog.Title className="font-heading text-lg font-bold text-foreground">
              Cancel this application?
            </AlertDialog.Title>
            <AlertDialog.Description className="mt-2 text-sm leading-6 text-muted-foreground">
              {applicationToCancel
                ? `Your pending application for “${applicationToCancel.title}” will be marked as cancelled.`
                : "This pending application will be marked as cancelled."}
            </AlertDialog.Description>
            <div className="mt-6 flex flex-col-reverse justify-end gap-2 sm:flex-row">
              <AlertDialog.Close
                render={
                  <Button
                    type="button"
                    variant="outline"
                    className="h-10 rounded-full px-4"
                  >
                    Keep application
                  </Button>
                }
              />
              <Button
                type="button"
                variant="destructive"
                className="h-10 rounded-full px-4"
                onClick={confirmCancellation}
              >
                Cancel application
              </Button>
            </div>
          </AlertDialog.Popup>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    </>
  );
}
