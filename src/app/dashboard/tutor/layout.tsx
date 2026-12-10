import type { ReactNode } from "react";

import { requireDashboardRole } from "@/lib/dashboard-auth";

export default async function TutorDashboardLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  await requireDashboardRole("tutor");
  return children;
}
