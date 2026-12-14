import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";

export type DashboardRole = "student" | "tutor" | "admin";

type DashboardUser = {
  role?: string | null;
  userRole?: string | null;
};

async function fetchSessionWithRetry() {
  const requestHeaders = await headers();

  try {
    return await auth.api.getSession({ headers: requestHeaders });
  } catch (error) {
    // A cold serverless instance can fail its first MongoDB lookup
    // (server selection / connection warm-up). Better Auth rethrows that as
    // FAILED_TO_GET_SESSION instead of returning null, so without handling
    // here the throw escapes to the root error boundary. Retry once on the
    // now-warm connection; if it still fails, rethrow so the error UI (with
    // its retry action) handles it instead of masking an outage as a logout.
    console.error(
      "[dashboard-auth] getSession failed, retrying once",
      error instanceof Error ? error.message : error,
    );
    await new Promise((resolve) => setTimeout(resolve, 300));
    return auth.api.getSession({ headers: requestHeaders });
  }
}

const getSession = cache(fetchSessionWithRetry);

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
