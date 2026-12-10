import { redirect } from "next/navigation";

import {
  getDashboardPath,
  requireDashboardRole,
} from "@/lib/dashboard-auth";

export default async function DashboardPage() {
  const { role } = await requireDashboardRole();
  redirect(getDashboardPath(role));
}
