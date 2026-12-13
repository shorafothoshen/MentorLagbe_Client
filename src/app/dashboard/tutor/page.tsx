"use client";

import { useEffect, useState } from "react";
import {
  BadgeCheck,
  ClipboardList,
  UsersRound,
} from "lucide-react";

import { StatsCard } from "@/components/dashboard/StatsCard";
import { TutorApplicationsChart } from "@/components/dashboard/TutorApplicationsChart";
import {
  getApplications,
  getMyTuitions,
} from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import type { ApplicationRecord } from "@/types/application";
import type { Tuition } from "@/types/tuition";

export default function TutorDashboardPage() {
  const { data: session } = authClient.useSession();
  const [tuitions, setTuitions] = useState<Tuition[]>([]);
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void Promise.all([getMyTuitions(), getApplications()])
      .then(([ownTuitions, ownApplications]) => {
        if (active) {
          setTuitions(ownTuitions);
          setApplications(ownApplications);
        }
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

  const activeApprovedCount = tuitions.filter(
    (tuition) => tuition.isActive && tuition.approvalStatus === "Approved",
  ).length;
  const activity = getApplicationActivity(applications);
  const plan = session?.user.plan === "pro" ? "Pro" : "Free";

  return (
    <>
      <p className="eyebrow">Tutor overview</p>
      <h1 className="dashboard-title mt-3">Your teaching dashboard</h1>
      <p className="dashboard-subtitle mt-2">
        Manage your listings and discover new learners.
      </p>
      {loadError && (
        <p role="alert" className="dashboard-alert mt-6">
          {loadError}
        </p>
      )}

      <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Total Posted"
          value={isLoading ? "—" : tuitions.length}
          icon={ClipboardList}
          description="All your tuition posts"
        />
        <StatsCard
          title="Active / Approved"
          value={isLoading ? "—" : activeApprovedCount}
          icon={BadgeCheck}
          description="Visible to students"
        />
        <StatsCard
          title="Total Applicants"
          value={isLoading ? "—" : applications.length}
          icon={UsersRound}
          description="Across your tuition posts"
        />
        <StatsCard
          title="Plan"
          value={plan}
          icon={BadgeCheck}
          description={plan === "Pro" ? "Unlimited active posts" : "2 active posts included"}
        />
      </div>

      <TutorApplicationsChart applicationActivity={activity} />
    </>
  );
}

function getApplicationActivity(applications: ApplicationRecord[]) {
  const now = new Date();
  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - 5 + index, 1);
    return {
      key: `${date.getFullYear()}-${date.getMonth()}`,
      month: new Intl.DateTimeFormat("en", { month: "short" }).format(date),
      applicants: 0,
    };
  });
  const monthsByKey = new Map(months.map((month) => [month.key, month]));
  for (const application of applications) {
    const date = new Date(application.appliedAt);
    const bucket = monthsByKey.get(`${date.getFullYear()}-${date.getMonth()}`);
    if (bucket) bucket.applicants += 1;
  }
  return months.map(({ month, applicants }) => ({ month, applicants }));
}
