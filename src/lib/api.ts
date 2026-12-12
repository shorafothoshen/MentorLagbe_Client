"use client";

import { formatMediumDate } from "@/lib/utils";
import type { ApplicationRecord } from "@/types/application";
import type {
  AdminOverview,
  AdminTransaction,
  AdminTuition,
  AdminUser,
  StudentApplication,
  TutorApplicant,
} from "@/types/dashboard";
import type { PaymentRecord } from "@/types/payment";
import type { Tuition, TuitionPage, TuitionWriteValues } from "@/types/tuition";
import type { AdminUserRecord } from "@/types/user";

type ApiRequestOptions = RequestInit & {
  authenticated?: boolean;
};

class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type RawTuitionList = {
  data: Tuition[];
  total: number;
  page: number;
  totalPages: number;
};

type RawAdminUser = {
  _id?: string | { toString(): string };
  id?: string;
  name?: string;
  email?: string;
  role?: string;
  userRole?: string;
  createdAt?: string;
};

type RawAdminStats = {
  totalUsers: number;
  totalTutors: number;
  pendingTuitions: number;
  approvedTuitions: number;
  totalRevenue: number;
};

type RawPayment = PaymentRecord;

function getApiBaseUrl() {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim().replace(/\/+$/, "");
  if (!baseUrl) {
    throw new Error("Set NEXT_PUBLIC_API_BASE_URL in the client .env file.");
  }
  return baseUrl;
}

async function getBearerToken() {
  const response = await fetch("/api/auth/token", {
    method: "GET",
    credentials: "same-origin",
    cache: "no-store",
  });
  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error("Could not retrieve an authentication token.");
  }

  if (
    !response.ok ||
    typeof payload !== "object" ||
    payload === null ||
    !("token" in payload) ||
    typeof payload.token !== "string"
  ) {
    throw new Error("Sign in to continue.");
  }
  return payload.token;
}

async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const { authenticated = false, headers: requestHeaders, ...init } = options;
  const headers = new Headers(requestHeaders);

  if (authenticated) {
    headers.set("Authorization", `Bearer ${await getBearerToken()}`);
  }
  if (!(init.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  let response: Response;
  try {
    response = await fetch(`${getApiBaseUrl()}${path}`, {
      ...init,
      headers,
    });
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Could not connect to the API: ${error.message}`);
    }
    throw new Error("Could not connect to the API.");
  }

  const text = await response.text();
  let payload: unknown = null;
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      throw new Error("The API returned an invalid response.");
    }
  }

  if (!response.ok) {
    const message =
      typeof payload === "object" && payload !== null
        ? "message" in payload && typeof payload.message === "string"
          ? payload.message
          : "msg" in payload && typeof payload.msg === "string"
            ? payload.msg
            : "The request could not be completed."
        : "The request could not be completed.";
    throw new ApiError(response.status, message);
  }

  return payload as T;
}

function toApplicationRecord(raw: Record<string, unknown>): ApplicationRecord {
  const status = String(raw.status ?? "Pending").toLowerCase();

  return {
    _id: String(raw._id ?? ""),
    tuitionId: String(raw.tuitionId ?? ""),
    tuitionTitle: String(raw.tuitionTitle ?? ""),
    subject: String(raw.subject ?? ""),
    monthlyFee: Number(raw.monthlyFee ?? 0),
    tutorId: String(raw.tutorId ?? ""),
    tutorName: String(raw.tutorName ?? raw.tutorEmail ?? ""),
    tutorEmail: String(raw.tutorEmail ?? ""),
    studentId: String(raw.studentId ?? ""),
    studentName: String(raw.studentName ?? ""),
    studentEmail: String(raw.studentEmail ?? ""),
    studentPhone: String(raw.studentPhone ?? ""),
    preferredSchedule: String(raw.preferredSchedule ?? ""),
    studentNote: String(raw.studentNote ?? ""),
    status:
      status === "accepted" || status === "rejected" ? status : "pending",
    appliedAt: String(raw.appliedAt ?? new Date().toISOString()),
  };
}

function toAdminUserRecord(raw: RawAdminUser): AdminUserRecord {
  return {
    _id: String(raw._id ?? raw.id ?? ""),
    name: String(raw.name ?? ""),
    email: String(raw.email ?? ""),
    role:
      raw.role === "admin" || raw.userRole === "admin"
        ? "admin"
        : raw.userRole === "tutor" || raw.role === "tutor"
          ? "tutor"
          : "student",
    createdAt: String(raw.createdAt ?? ""),
  };
}

const roleLabels: Record<AdminUserRecord["role"], AdminUser["role"]> = {
  student: "Student",
  tutor: "Tutor",
  admin: "Admin",
};

const planLabels: Record<string, AdminTransaction["plan"]> = {
  free: "Free",
  pro: "Pro",
  Free: "Free",
  Pro: "Pro",
};

function toStudentApplication(
  application: ApplicationRecord,
): StudentApplication {
  return {
    id: application._id,
    title: application.tuitionTitle,
    tutorName: application.tutorName,
    tutorEmail: application.tutorEmail,
    monthlyFee: application.monthlyFee,
    appliedDate: formatMediumDate(application.appliedAt),
    status: application.status,
  };
}

function toTutorApplicant(application: ApplicationRecord): TutorApplicant {
  return {
    id: application._id,
    studentName: application.studentName,
    email: application.studentEmail,
    phone: application.studentPhone,
    schedule: application.preferredSchedule,
    note: application.studentNote,
    tuitionId: application.tuitionId,
    tuitionTitle: application.tuitionTitle,
    status: application.status,
  };
}

function toAdminUser(user: AdminUserRecord): AdminUser {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: roleLabels[user.role],
    joined: user.createdAt ? formatMediumDate(user.createdAt) : "",
  };
}

function toAdminTuition(tuition: Tuition): AdminTuition {
  const approvalStatus = tuition.approvalStatus.toLowerCase();
  const status =
    approvalStatus === "approved"
      ? "Approved"
      : approvalStatus === "rejected"
        ? "Rejected"
        : "Pending";

  return {
    id: tuition._id,
    title: tuition.title,
    tutor: tuition.tutorName,
    subject: tuition.subject,
    monthlyFee: tuition.monthlyFee,
    status,
    updated: tuition.createdAt ? formatMediumDate(tuition.createdAt) : "",
  };
}

function toAdminTransaction(payment: PaymentRecord): AdminTransaction {
  return {
    id: payment.transactionId || payment._id,
    userName: payment.userName,
    email: payment.userEmail,
    role: payment.userRole === "tutor" ? "Tutor" : "Student",
    plan: planLabels[payment.planName] ?? "Free",
    amount: payment.amount,
    transactionId: payment.transactionId,
    date: payment.paidAt ? formatMediumDate(payment.paidAt) : "",
  };
}

function toRevenueByMonth(payments: RawPayment[]) {
  const now = new Date();
  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - 5 + index, 1);
    return {
      key: `${date.getFullYear()}-${date.getMonth()}`,
      month: new Intl.DateTimeFormat("en", { month: "short" }).format(date),
      revenue: 0,
    };
  });
  const monthsByKey = new Map(months.map((month) => [month.key, month]));

  for (const payment of payments) {
    if (!payment.paidAt) continue;
    const date = new Date(payment.paidAt);
    if (Number.isNaN(date.getTime())) continue;
    const bucket = monthsByKey.get(`${date.getFullYear()}-${date.getMonth()}`);
    if (bucket) bucket.revenue += Number(payment.amount ?? 0);
  }

  return months.map(({ month, revenue }) => ({ month, revenue }));
}

async function fetchAdminPayments() {
  const result = await apiRequest<{ payments?: RawPayment[] }>("/api/payments", {
    authenticated: true,
  });
  return result.payments ?? [];
}

export function getFeaturedTuitions() {
  return apiRequest<Tuition[]>("/api/home/featured");
}

export function getTuitions(
  filters: {
    search?: string;
    subject?: string;
    classLevel?: string;
    mode?: string;
    page?: number;
    limit?: number;
  } = {},
  signal?: AbortSignal,
) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value !== undefined && value !== "") query.set(key, String(value));
  }
  return apiRequest<RawTuitionList>(`/api/tuitions?${query.toString()}`, {
    signal,
  }).then<TuitionPage>((result) => ({
    items: result.data,
    pagination: {
      page: result.page,
      limit: filters.limit ?? 9,
      total: result.total,
      totalPages: result.totalPages,
    },
  }));
}

export function getMyTuitions() {
  return apiRequest<Tuition[]>("/api/tuitions/my", { authenticated: true });
}

export function createTuition(values: TuitionWriteValues) {
  return apiRequest<Tuition>("/api/tuitions", {
    method: "POST",
    authenticated: true,
    body: JSON.stringify(values),
  });
}

export async function updateTuition(
  id: string,
  values: Partial<TuitionWriteValues>,
) {
  await apiRequest<{ message?: string }>(
    `/api/tuitions/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      authenticated: true,
      body: JSON.stringify(values),
    },
  );
  const tuitions = await getMyTuitions();
  const updated = tuitions.find((tuition) => tuition._id === id);
  if (!updated) {
    throw new Error("Could not reload the updated tuition.");
  }
  return updated;
}

export async function setTuitionActive(id: string, isActive: boolean) {
  const current = await getMyTuitions();
  const tuition = current.find((item) => item._id === id);
  if (!tuition) {
    throw new Error("Tuition not found.");
  }

  if (tuition.isActive === isActive) {
    return tuition;
  }

  await apiRequest<{ message?: string }>(
    `/api/tuitions/${encodeURIComponent(id)}/toggle`,
    { method: "PATCH", authenticated: true },
  );

  const tuitions = await getMyTuitions();
  const updated = tuitions.find((item) => item._id === id);
  if (!updated) {
    throw new Error("Could not reload the updated tuition.");
  }
  return updated;
}

export async function deleteTuition(id: string) {
  await apiRequest<{ message?: string }>(
    `/api/tuitions/${encodeURIComponent(id)}`,
    { method: "DELETE", authenticated: true },
  );
  return { id };
}

export async function submitApplication(values: {
  tuitionId: string;
  phone: string;
  preferredSchedule: string;
  learningNote: string;
}) {
  const result = await apiRequest<Record<string, unknown>>(
    "/api/applications",
    {
      method: "POST",
      authenticated: true,
      body: JSON.stringify({
        tuitionId: values.tuitionId,
        studentPhone: values.phone,
        preferredSchedule: values.preferredSchedule,
        studentNote: values.learningNote,
      }),
    },
  );
  return toApplicationRecord(result);
}

async function fetchApplications(path: string) {
  const result = await apiRequest<Record<string, unknown>[]>(path, {
    authenticated: true,
  });
  return result.map(toApplicationRecord);
}

export async function getApplications() {
  try {
    return await fetchApplications("/api/applications/my");
  } catch (error) {
    if (error instanceof ApiError && error.status === 403) {
      return fetchApplications("/api/applications/applicants");
    }
    throw error;
  }
}

export async function getStudentApplications() {
  return (await getApplications()).map(toStudentApplication);
}

export async function getTutorApplicants() {
  return (await getApplications()).map(toTutorApplicant);
}

export async function updateApplicationStatus(
  id: string,
  status: "accepted" | "rejected",
) {
  await apiRequest<{ message?: string }>(
    `/api/applications/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      authenticated: true,
      body: JSON.stringify({
        status: status === "accepted" ? "Accepted" : "Rejected",
      }),
    },
  );
}

export async function deleteApplication(id: string) {
  await apiRequest<{ message?: string }>(
    `/api/applications/${encodeURIComponent(id)}`,
    { method: "DELETE", authenticated: true },
  );
  return { id };
}

export function getBookmarks() {
  return apiRequest<Tuition[]>("/api/bookmarks", { authenticated: true });
}

export async function getBookmarkCount() {
  const result = await apiRequest<{ count?: number }>("/api/bookmarks/count", {
    authenticated: true,
  });

  return typeof result?.count === "number" ? result.count : 0;
}

export async function addBookmark(tuitionId: string) {
  await apiRequest<{ message?: string }>("/api/bookmarks", {
    method: "POST",
    authenticated: true,
    body: JSON.stringify({ tuitionId }),
  });
  return { tuitionId };
}

export async function removeBookmark(tuitionId: string) {
  await apiRequest<{ message?: string }>(
    `/api/bookmarks/${encodeURIComponent(tuitionId)}`,
    { method: "DELETE", authenticated: true },
  );
  return { tuitionId };
}

export async function getAdminOverview() {
  const [stats, users, payments] = await Promise.all([
    apiRequest<RawAdminStats>("/api/admin/stats", { authenticated: true }),
    apiRequest<RawAdminUser[]>("/api/admin/users", { authenticated: true }),
    fetchAdminPayments(),
  ]);

  const usersByRole = { student: 0, tutor: 0, admin: 0 };
  for (const user of users) {
    usersByRole[toAdminUserRecord(user).role] += 1;
  }

  return {
    totalUsers: stats.totalUsers,
    totalTutors: stats.totalTutors,
    pendingTuitions: stats.pendingTuitions,
    approvedTuitions: stats.approvedTuitions,
    totalRevenue: stats.totalRevenue,
    usersByRole,
    revenueByMonth: toRevenueByMonth(payments),
  } satisfies AdminOverview;
}

export async function getAdminUsers() {
  const result = await apiRequest<RawAdminUser[]>("/api/admin/users", {
    authenticated: true,
  });
  return { items: result.map(toAdminUserRecord).map(toAdminUser) };
}

export async function updateAdminUserRole(
  id: string,
  role: AdminUserRecord["role"],
) {
  await apiRequest<{ message?: string }>(
    `/api/admin/users/${encodeURIComponent(id)}/role`,
    {
      method: "PATCH",
      authenticated: true,
      body: JSON.stringify({ role }),
    },
  );
  return { id, role };
}

export async function getAdminTuitions() {
  const result = await apiRequest<Tuition[]>("/api/admin/tuitions", {
    authenticated: true,
  });
  return { items: result.map(toAdminTuition) };
}

export async function updateAdminTuitionApproval(
  id: string,
  approvalStatus: "approved" | "rejected",
) {
  await apiRequest<{ message?: string }>(
    `/api/admin/tuitions/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      authenticated: true,
      body: JSON.stringify({
        approvalStatus: approvalStatus === "approved" ? "Approved" : "Rejected",
      }),
    },
  );

  const { items } = await getAdminTuitions();
  const updated = items.find((tuition) => tuition.id === id);
  if (!updated) {
    throw new Error("Could not reload the updated tuition.");
  }
  return updated;
}

export async function getAdminPayments() {
  return { items: (await fetchAdminPayments()).map(toAdminTransaction) };
}

export function createCheckoutSession() {
  return fetch("/api/checkout_sessions", {
    method: "POST",
    credentials: "same-origin",
    cache: "no-store",
  }).then(async (response) => {
    const payload: unknown = await response.json().catch(() => null);

    if (
      !response.ok ||
      typeof payload !== "object" ||
      payload === null ||
      !("url" in payload) ||
      typeof payload.url !== "string"
    ) {
      const message =
        typeof payload === "object" &&
        payload !== null &&
        "error" in payload &&
        typeof payload.error === "string"
          ? payload.error
          : "Could not start Stripe checkout.";
      throw new Error(message);
    }

    return { url: payload.url };
  });
}

export async function verifyCheckoutSession(sessionId: string) {
  const response = await fetch(
    `/api/payments/verify?session_id=${encodeURIComponent(sessionId)}`,
    {
      credentials: "same-origin",
      cache: "no-store",
    },
  );
  const payload: unknown = await response.json().catch(() => null);

  if (
    !response.ok ||
    typeof payload !== "object" ||
    payload === null ||
    !("plan" in payload) ||
    typeof payload.plan !== "string"
  ) {
    const message =
      typeof payload === "object" &&
      payload !== null &&
      "error" in payload &&
      typeof payload.error === "string"
        ? payload.error
        : "Could not confirm the Stripe payment.";
    throw new Error(message);
  }

  const planName =
    "planName" in payload && typeof payload.planName === "string"
      ? payload.planName
      : "Pro";
  const amount =
    "amount" in payload && typeof payload.amount === "number"
      ? payload.amount
      : null;
  const currency =
    "currency" in payload && typeof payload.currency === "string"
      ? payload.currency
      : "usd";

  return { plan: payload.plan, planName, amount, currency };
}

export async function uploadImage(file: File) {
  const formData = new FormData();
  formData.set("image", file);
  const response = await fetch("/api/upload/image", {
    method: "POST",
    body: formData,
  });
  const payload: unknown = await response.json();
  if (
    !response.ok ||
    typeof payload !== "object" ||
    payload === null ||
    !("url" in payload) ||
    typeof payload.url !== "string"
  ) {
    const message =
      typeof payload === "object" &&
      payload !== null &&
      "error" in payload &&
      typeof payload.error === "string"
        ? payload.error
        : "Could not upload the selected image.";
    throw new Error(message);
  }
  return payload.url;
}
