"use client";

import { useEffect, useState } from "react";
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
  getStudentApplications,
} from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { formatStatus } from "@/lib/utils";
import type { StudentApplication } from "@/types/dashboard";

const recentApplicationColumns: DataTableColumn<StudentApplication>[] = [
  { key: "title", header: "Tuition Title" },
  { key: "tutorName", header: "Tutor" },
  {
    key: "status",
    header: "Status",
    cell: (row) => <StatusBadge label={formatStatus(row.status)} />,
  },
];

export default function StudentDashboardPage() {
  const { data: session } = authClient.useSession();
  const [applications, setApplications] = useState<StudentApplication[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void getStudentApplications()
      .then((records) => {
        if (active) setApplications(records);
      })
      .catch((error: unknown) => {
        if (active) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Could not load your dashboard.",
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

  const acceptedCount = applications.filter(
    (application) => application.status === "accepted",
  ).length;
  const pendingCount = applications.filter(
    (application) => application.status === "pending",
  ).length;
  const userName = session?.user.name ?? "Student";
  const firstName = userName.trim().split(/\s+/)[0] || "Student";
  const plan = session?.user.plan ?? "free";

  return (
    <>
      <p className="eyebrow">Student overview</p>
      <h1 className="mt-2 text-3xl font-bold">Welcome, {firstName}</h1>
      <p className="muted mt-2">
        Here is a snapshot of your learning journey.
      </p>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Total Applied"
          value={isLoading ? "—" : applications.length}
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
          value={plan === "pro" ? "Pro" : "Free"}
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
              {plan === "pro" ? "Student Pro active" : "Student Pro"}
            </span>
            <h2 className="mt-3 font-heading text-xl font-bold tracking-tight sm:text-2xl">
              Make your next learning match happen sooner
            </h2>
            <p className="mt-2 text-sm leading-6 text-primary-foreground/80">
              {plan === "pro"
                ? "Your Pro membership is active."
                : "Get priority booking and unlimited saved tuitions with Student Pro."}
            </p>
          </div>
          {plan !== "pro" && (
            <Button
              render={<Link href="/pricing" />}
              nativeButton={false}
              className="h-11 shrink-0 rounded-full bg-background px-5 font-semibold text-foreground hover:bg-background/90"
            >
              Explore plans
            </Button>
          )}
        </div>
      </section>

      {loadError && (
        <p role="alert" className="mt-5 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">
          {loadError}
        </p>
      )}
      <DataTable
        title="Recent applications"
        columns={recentApplicationColumns}
        rows={applications.slice(0, 3)}
        getRowKey={(application) => application.id}
        isLoading={isLoading}
      />
    </>
  );
}
