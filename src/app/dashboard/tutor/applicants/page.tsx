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
  MOCK_TUTOR_APPLICANTS,
  type TutorApplicant,
  type TutorApplicantStatus,
} from "@/lib/mock-tutor-data";

function formatStatus(status: TutorApplicantStatus) {
  return status[0].toUpperCase() + status.slice(1);
}

export default function ApplicantsPage() {
  const [applicants, setApplicants] = useState(MOCK_TUTOR_APPLICANTS);

  const updateStatus = (
    applicant: TutorApplicant,
    status: Exclude<TutorApplicantStatus, "pending">,
  ) => {
    setApplicants((current) =>
      current.map((item) =>
        item.id === applicant.id ? { ...item, status } : item,
      ),
    );
    toast.success(
      status === "accepted" ? "Applicant accepted" : "Applicant rejected",
      { description: `${applicant.studentName} · ${applicant.tuitionTitle}` },
    );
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
      <DataTable
        title="Tuition applicants"
        columns={columns}
        rows={applicants}
        getRowKey={(applicant) => applicant.id}
        emptyTitle="No applicants yet"
        emptyDescription="New student applications will appear here."
      />
    </>
  );
}
