export type UserRole = "student" | "tutor" | "admin";

export type AdminUserRecord = {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
};
