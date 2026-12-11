"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import {
  DataTable,
  type DataTableColumn,
} from "@/components/dashboard/DataTable";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/Button";
import {
  getTutorApplicants,
  updateApplicationStatus,
} from "@/lib/api";
import { formatStatus } from "@/lib/utils";
import type {
  TutorApplicant,
  TutorApplicantStatus,
} from "@/types/dashboard";

export default function ApplicantsPage() {
  const [applicants, setApplicants] = useState<TutorApplicant[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void getTutorApplicants()
      .then((records) => {
        if (active) setApplicants(records);
      })
      .catch((error: unknown) => {
        if (active) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Could not load applicants.",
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

  const updateStatus = async (
    applicant: TutorApplicant,
    status: Exclude<TutorApplicantStatus, "pending">,
  ) => {
    try {
      await updateApplicationStatus(applicant.id, status);
      setApplicants((current) =>
        current.map((item) =>
          item.id === applicant.id ? { ...item, status } : item,
        ),
      );
      toast.success(
        status === "accepted" ? "Applicant accepted" : "Applicant rejected",
        { description: `${applicant.studentName} · ${applicant.tuitionTitle}` },
      );
    } catch (error) {
      toast.error("Could not update applicant status", {
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    }
  };

  const columns: DataTableColumn<TutorApplicant>[] = [
    { key: "studentName", header: "Student Name" },
    { key: "email", header: "Email" },
    { key: "phone", header: "Phone" },
    { key: "schedule", header: "Schedule" },
    {
      key: "note",
      header: "Note",
      cell: (applicant) => (
        <span className="block max-w-64 whitespace-normal text-sm leading-5 text-muted-foreground">
          {applicant.note}
        </span>
      ),
    },
    {
      key: "tuitionTitle",
      header: "Tuition Title",
      cell: (applicant) => (
        <span className="block max-w-56 whitespace-normal font-medium">
          {applicant.tuitionTitle}
        </span>
      ),
    },
    {
      key: "status",
      header: "Decision",
      cell: (applicant) =>
        applicant.status === "pending" ? (
          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button
              type="button"
              size="sm"
              className="h-8 rounded-full px-3"
              onClick={() => updateStatus(applicant, "accepted")}
            >
              Accept
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="h-8 rounded-full border-destructive/25 px-3 text-destructive hover:bg-destructive/10 hover:text-destructive"
              onClick={() => updateStatus(applicant, "rejected")}
            >
              Reject
            </Button>
          </div>
        ) : (
          <StatusBadge label={formatStatus(applicant.status)} />
        ),
    },
  ];

  return (
    <>
      <h1 className="text-3xl font-bold">Applicants</h1>
      <p className="muted mt-2">
        Review student details and respond to tuition applications.
      </p>
      {loadError && (
        <p role="alert" className="mt-5 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">
          {loadError}
        </p>
      )}
      <DataTable
        title="Tuition applicants"
        columns={columns}
        rows={applicants}
        getRowKey={(applicant) => applicant.id}
        emptyTitle={isLoading ? "Loading applicants…" : "No applicants yet"}
        emptyDescription={isLoading ? "Applications are loading." : "New student applications will appear here."}
      />
    </>
  );
}
