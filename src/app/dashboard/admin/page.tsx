import {
  ClipboardCheck,
  GraduationCap,
  UsersRound,
  Wallet,
} from "lucide-react";

import { AdminOverviewCharts } from "@/components/dashboard/AdminOverviewCharts";
import { StatsCard } from "@/components/dashboard/StatsCard";
import {
  MOCK_ADMIN_TUITIONS,
  MOCK_ADMIN_USERS,
  MOCK_REVENUE_BY_MONTH,
} from "@/lib/mock-admin-data";

export default function AdminDashboardPage() {
  const pendingTuitions = MOCK_ADMIN_TUITIONS.filter(
    (tuition) => tuition.status === "Pending",
  ).length;
  const approvedTuitions = MOCK_ADMIN_TUITIONS.filter(
    (tuition) => tuition.status === "Approved",
  ).length;
  const totalRevenue = MOCK_REVENUE_BY_MONTH.reduce(
    (total, month) => total + month.revenue,
    0,
  );

  return (
    <>
      <p className="eyebrow">Platform overview</p>
      <h1 className="mt-2 text-3xl font-bold">Admin dashboard</h1>
      <p className="muted mt-2">
        Monitor members, tuition moderation, and platform revenue.
      </p>
      <div className="mt-7 grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        <StatsCard
          title="Total users"
          value={MOCK_ADMIN_USERS.length}
          icon={UsersRound}
          description="Registered members"
        />
        <StatsCard
          title="Total tutors"
          value={MOCK_ADMIN_USERS.filter((user) => user.role === "Tutor").length}
          icon={GraduationCap}
          description="Tutor accounts"
        />
        <StatsCard
          title="Pending / approved tuitions"
          value={`${pendingTuitions} / ${approvedTuitions}`}
          icon={ClipboardCheck}
          description="Pending / approved"
        />
        <StatsCard
          title="Total revenue"
          value={totalRevenue}
          prefix="৳"
          icon={Wallet}
          description="Mock revenue · last 6 months"
        />
      </div>
      <AdminOverviewCharts />
    </>
  );
}
