import type { ReactNode } from "react";

import { requireDashboardRole } from "@/lib/dashboard-auth";

export default async function StudentDashboardLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  await requireDashboardRole("student");
  return children;
}
