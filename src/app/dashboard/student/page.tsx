import Link from "next/link";
import {
  BookOpenCheck,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Sparkles,
} from "lucide-react";

import {
  DataTable,
  type DataTableColumn,
} from "@/components/dashboard/DataTable";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/Button";
import {
  MOCK_STUDENT_APPLICATIONS,
  type StudentApplication,
} from "@/lib/mock-student-data";

const recentApplicationColumns: DataTableColumn<StudentApplication>[] = [
  { key: "title", header: "Tuition Title" },
  { key: "tutorName", header: "Tutor" },
  {
    key: "status",
    header: "Status",
    cell: (row) => (
      <StatusBadge
        label={row.status[0].toUpperCase() + row.status.slice(1)}
      />
    ),
  },
];

export default function StudentDashboardPage() {
  const acceptedCount = MOCK_STUDENT_APPLICATIONS.filter(
    (application) => application.status === "accepted",
  ).length;
  const pendingCount = MOCK_STUDENT_APPLICATIONS.filter(
    (application) => application.status === "pending",
  ).length;

  return (
    <>
      <p className="eyebrow">Student overview</p>
      <h1 className="mt-2 text-3xl font-bold">Good morning, Ayesha</h1>
      <p className="muted mt-2">
        Here is a snapshot of your learning journey.
      </p>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Total Applied"
          value={MOCK_STUDENT_APPLICATIONS.length}
          icon={ClipboardList}
          description="All-time applications"
        />
        <StatsCard
          title="Accepted"
          value={acceptedCount}
          icon={CheckCircle2}
          description="Ready to get started"
        />
        <StatsCard
          title="Pending"
          value={pendingCount}
          icon={Clock3}
          description="Awaiting tutor response"
        />
        <StatsCard
          title="Current Plan"
          value="Free"
          icon={BookOpenCheck}
          description="Student account"
        />
      </div>

      <section className="relative mt-7 overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary/75 p-6 text-primary-foreground shadow-lg shadow-primary/15 sm:p-8">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-10 size-64 rounded-full bg-white/10 blur-3xl"
        />
        <div className="relative flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Student Pro
            </span>
            <h2 className="mt-3 font-heading text-xl font-bold tracking-tight sm:text-2xl">
              Make your next learning match happen sooner
            </h2>
            <p className="mt-2 text-sm leading-6 text-primary-foreground/80">
              Get priority booking and unlimited saved tuitions with Student
              Pro.
            </p>
          </div>
          <Button
            render={<Link href="/pricing" />}
            nativeButton={false}
            className="h-11 shrink-0 rounded-full bg-background px-5 font-semibold text-foreground hover:bg-background/90"
          >
            Explore plans
          </Button>
        </div>
      </section>

      <DataTable
        title="Recent applications"
        columns={recentApplicationColumns}
        rows={MOCK_STUDENT_APPLICATIONS.slice(0, 3)}
        getRowKey={(application) => application.id}
      />
    </>
  );
}
