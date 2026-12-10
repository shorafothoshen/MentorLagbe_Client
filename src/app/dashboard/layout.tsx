import type { ReactNode } from "react";

import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { requireDashboardRole } from "@/lib/dashboard-auth";

export default async function DashboardLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const { role } = await requireDashboardRole();

  return <DashboardShell role={role}>{children}</DashboardShell>;
}
