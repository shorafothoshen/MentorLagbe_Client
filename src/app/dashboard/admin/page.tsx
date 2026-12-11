"use client";

import { useEffect, useState } from "react";
import {
  ClipboardCheck,
  GraduationCap,
  UsersRound,
  Wallet,
} from "lucide-react";

import { AdminOverviewCharts } from "@/components/dashboard/AdminOverviewCharts";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { getAdminOverview } from "@/lib/api";
import type { AdminOverview } from "@/types/dashboard";

export default function AdminDashboardPage() {
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void getAdminOverview()
      .then((result) => {
        if (active) setOverview(result);
      })
      .catch((error: unknown) => {
        if (active) {
          setLoadError(
            error instanceof Error ? error.message : "Could not load overview.",
          );
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <p className="eyebrow">Platform overview</p>
      <h1 className="mt-2 text-3xl font-bold">Admin dashboard</h1>
      <p className="muted mt-2">
        Monitor members, tuition moderation, and platform revenue.
      </p>
      {loadError && (
        <p role="alert" className="mt-5 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">
          {loadError}
        </p>
      )}
      <div className="mt-7 grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        <StatsCard
          title="Total users"
          value={overview?.totalUsers ?? "—"}
          icon={UsersRound}
          description="Registered members"
        />
        <StatsCard
          title="Total tutors"
          value={overview?.totalTutors ?? "—"}
          icon={GraduationCap}
          description="Tutor accounts"
        />
        <StatsCard
          title="Pending / approved tuitions"
          value={
            overview
              ? `${overview.pendingTuitions} / ${overview.approvedTuitions}`
              : "—"
          }
          icon={ClipboardCheck}
          description="Pending / approved"
        />
        <StatsCard
          title="Total revenue"
          value={overview?.totalRevenue ?? "—"}
          prefix="৳"
          icon={Wallet}
          description="Verified paid transactions"
        />
      </div>
      {overview && (
        <AdminOverviewCharts
          totalUsers={overview.totalUsers}
          usersByRole={overview.usersByRole}
          revenueByMonth={overview.revenueByMonth}
        />
      )}
    </>
  );
}
