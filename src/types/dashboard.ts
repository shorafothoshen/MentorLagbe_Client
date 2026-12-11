export type AdminUserRole = "Student" | "Tutor" | "Admin";

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: AdminUserRole;
  joined: string;
};

export type AdminTuitionStatus = "Pending" | "Approved" | "Rejected";

export type AdminTuition = {
  id: string;
  title: string;
  tutor: string;
  subject: string;
  monthlyFee: number;
  status: AdminTuitionStatus;
  updated: string;
};

export type AdminTransaction = {
  id: string;
  userName: string;
  email: string;
  role: Exclude<AdminUserRole, "Admin">;
  plan: "Free" | "Pro";
  amount: number;
  transactionId: string;
  date: string;
};

export type StudentApplicationStatus =
  | "pending"
  | "accepted"
  | "rejected"
  | "cancelled";

export type StudentApplication = {
  id: string;
  title: string;
  tutorName: string;
  tutorEmail: string;
  monthlyFee: number;
  appliedDate: string;
  status: StudentApplicationStatus;
};

export type TutorApplicantStatus = "pending" | "accepted" | "rejected";

export type TutorApplicant = {
  id: string;
  studentName: string;
  email: string;
  phone: string;
  schedule: string;
  note: string;
  tuitionId: string;
  tuitionTitle: string;
  status: TutorApplicantStatus;
};

export type AdminOverview = {
  totalUsers: number;
  totalTutors: number;
  pendingTuitions: number;
  approvedTuitions: number;
  totalRevenue: number;
  usersByRole: Record<"student" | "tutor" | "admin", number>;
  revenueByMonth: { month: string; revenue: number }[];
};
