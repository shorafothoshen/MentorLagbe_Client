import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";

export type DashboardRole = "student" | "tutor" | "admin";

type DashboardUser = {
  role?: string | null;
  userRole?: string | null;
};

const getSession = cache(async () =>
  auth.api.getSession({ headers: await headers() }),
);

export function getDashboardRole(user: DashboardUser): DashboardRole {
  if (user.role === "admin" || user.userRole === "admin") {
    return "admin";
  }

  return user.userRole === "tutor" ? "tutor" : "student";
}

export function getDashboardPath(role: DashboardRole) {
  return `/dashboard/${role}`;
}

export async function requireDashboardRole(expectedRole?: DashboardRole) {
  const session = await getSession();

  if (!session) {
    redirect("/sign-in");
  }

  const role = getDashboardRole(session.user);

  if (expectedRole && role !== expectedRole) {
    redirect(getDashboardPath(role));
  }

  return { session, role };
}
