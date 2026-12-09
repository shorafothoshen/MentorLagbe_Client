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

export const MOCK_ADMIN_USERS: AdminUser[] = [
  { id: "usr-001", name: "Ayesha Rahman", email: "ayesha.rahman@example.com", role: "Student", joined: "Jun 12, 2026" },
  { id: "usr-002", name: "Nusrat Jahan", email: "nusrat.jahan@example.com", role: "Tutor", joined: "Jun 11, 2026" },
  { id: "usr-003", name: "Rafi Ahmed", email: "rafi.ahmed@example.com", role: "Tutor", joined: "Jun 10, 2026" },
  { id: "usr-004", name: "Tahmid Hasan", email: "tahmid.hasan@example.com", role: "Student", joined: "Jun 09, 2026" },
  { id: "usr-005", name: "Maliha Rahman", email: "maliha.rahman@example.com", role: "Student", joined: "Jun 08, 2026" },
  { id: "usr-006", name: "Farhan Kabir", email: "farhan.kabir@example.com", role: "Tutor", joined: "Jun 07, 2026" },
  { id: "usr-007", name: "Nabila Islam", email: "nabila.islam@example.com", role: "Student", joined: "Jun 06, 2026" },
  { id: "usr-008", name: "Imran Hossain", email: "imran.hossain@example.com", role: "Student", joined: "Jun 05, 2026" },
  { id: "usr-009", name: "Sadia Akter", email: "sadia.akter@example.com", role: "Tutor", joined: "Jun 04, 2026" },
  { id: "usr-010", name: "Mahin Chowdhury", email: "mahin.chowdhury@example.com", role: "Student", joined: "Jun 03, 2026" },
  { id: "usr-011", name: "Tania Sultana", email: "tania.sultana@example.com", role: "Student", joined: "Jun 02, 2026" },
  { id: "usr-012", name: "Platform Admin", email: "admin@example.com", role: "Admin", joined: "Jun 01, 2026" },
];

export const MOCK_ADMIN_TUITIONS: AdminTuition[] = [
  { id: "tui-001", title: "HSC Mathematics exam preparation", tutor: "Nusrat Jahan", subject: "Mathematics", monthlyFee: 8000, status: "Pending", updated: "Jun 12, 2026" },
  { id: "tui-002", title: "Class 7 English and writing", tutor: "Rafi Ahmed", subject: "English", monthlyFee: 6000, status: "Approved", updated: "Jun 11, 2026" },
  { id: "tui-003", title: "University admission Physics", tutor: "Farhan Kabir", subject: "Physics", monthlyFee: 9500, status: "Pending", updated: "Jun 10, 2026" },
  { id: "tui-004", title: "Class 5 all subjects", tutor: "Sadia Akter", subject: "General", monthlyFee: 5000, status: "Approved", updated: "Jun 09, 2026" },
  { id: "tui-005", title: "IELTS speaking and writing", tutor: "Nusrat Jahan", subject: "English", monthlyFee: 7000, status: "Rejected", updated: "Jun 08, 2026" },
  { id: "tui-006", title: "Class 10 Chemistry revision", tutor: "Farhan Kabir", subject: "Chemistry", monthlyFee: 7500, status: "Approved", updated: "Jun 07, 2026" },
  { id: "tui-007", title: "HSC Biology weekly sessions", tutor: "Sadia Akter", subject: "Biology", monthlyFee: 8200, status: "Pending", updated: "Jun 06, 2026" },
  { id: "tui-008", title: "Class 8 Mathematics support", tutor: "Rafi Ahmed", subject: "Mathematics", monthlyFee: 5500, status: "Approved", updated: "Jun 05, 2026" },
];

export const MOCK_ADMIN_TRANSACTIONS: AdminTransaction[] = [
  { id: "txn-001", userName: "Nusrat Jahan", email: "nusrat.jahan@example.com", role: "Tutor", plan: "Pro", amount: 1200, transactionId: "ML-2026-2048", date: "Jun 12, 2026" },
  { id: "txn-002", userName: "Ayesha Rahman", email: "ayesha.rahman@example.com", role: "Student", plan: "Free", amount: 0, transactionId: "ML-2026-2047", date: "Jun 11, 2026" },
  { id: "txn-003", userName: "Farhan Kabir", email: "farhan.kabir@example.com", role: "Tutor", plan: "Pro", amount: 1200, transactionId: "ML-2026-2046", date: "Jun 10, 2026" },
  { id: "txn-004", userName: "Maliha Rahman", email: "maliha.rahman@example.com", role: "Student", plan: "Free", amount: 0, transactionId: "ML-2026-2045", date: "Jun 09, 2026" },
  { id: "txn-005", userName: "Sadia Akter", email: "sadia.akter@example.com", role: "Tutor", plan: "Pro", amount: 1200, transactionId: "ML-2026-2044", date: "Jun 08, 2026" },
  { id: "txn-006", userName: "Tahmid Hasan", email: "tahmid.hasan@example.com", role: "Student", plan: "Free", amount: 0, transactionId: "ML-2026-2043", date: "Jun 07, 2026" },
];

export const MOCK_REVENUE_BY_MONTH = [
  { month: "Jan", revenue: 245000 },
  { month: "Feb", revenue: 312000 },
  { month: "Mar", revenue: 278000 },
  { month: "Apr", revenue: 355000 },
  { month: "May", revenue: 412000 },
  { month: "Jun", revenue: 468000 },
];
