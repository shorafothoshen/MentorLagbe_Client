import {
  BadgeCheck,
  ClipboardList,
  UsersRound,
} from "lucide-react";

import { StatsCard } from "@/components/dashboard/StatsCard";
import { TutorApplicationsChart } from "@/components/dashboard/TutorApplicationsChart";
import {
  MOCK_TUTOR_APPLICANTS,
  MOCK_TUTOR_TUITIONS,
} from "@/lib/mock-tutor-data";

export default function TutorDashboardPage() {
  const activeApprovedCount = MOCK_TUTOR_TUITIONS.filter(
    (tuition) => tuition.isActive && tuition.approvalStatus === "Approved",
  ).length;

  return (
    <>
      <p className="eyebrow">Tutor overview</p>
      <h1 className="mt-2 text-3xl font-bold">Your teaching dashboard</h1>
      <p className="muted mt-2">
        Manage your listings and discover new learners.
      </p>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Total Posted"
          value={MOCK_TUTOR_TUITIONS.length}
          icon={ClipboardList}
          description="All your tuition posts"
        />
        <StatsCard
          title="Active / Approved"
          value={activeApprovedCount}
          icon={BadgeCheck}
          description="Visible to students"
        />
        <StatsCard
          title="Total Applicants"
          value={MOCK_TUTOR_APPLICANTS.length}
          icon={UsersRound}
          description="Across your tuition posts"
        />
        <StatsCard
          title="Plan"
          value="Free"
          icon={BadgeCheck}
          description="2 active posts included"
        />
      </div>

      <TutorApplicationsChart />
    </>
  );
}
